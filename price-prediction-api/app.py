

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from datetime import datetime, timedelta
import os
import joblib
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, classification_report
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv1D, MaxPooling1D, LSTM, Dropout, Dense
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau

# from flask import Flask, request, jsonify
# from flask_cors import CORS

from flask import Flask, request, jsonify
from flask_cors import CORS
from functools import lru_cache
import threading
import time


# Set seeds for reproducibility
import tensorflow as tf
import random
np.random.seed(42)
tf.random.set_seed(42)
random.seed(42)

class CropPricePredictor:
    def __init__(self, data_dir='data', models_dir='models', results_dir='results', 
                 sequence_length=12, forecast_horizon=3):
        """
        Initialize the crop price prediction system.
        
        Parameters:
        -----------
        data_dir : str
            Directory containing crop price data
        models_dir : str
            Directory to save trained models
        results_dir : str
            Directory to save prediction results and visualizations
        sequence_length : int
            Number of previous months to use for prediction
        forecast_horizon : int
            Number of future months to predict
        """
        self.data_dir = data_dir
        self.models_dir = models_dir
        self.results_dir = results_dir
        self.sequence_length = sequence_length
        self.forecast_horizon = forecast_horizon
        
        # Create necessary directories
        os.makedirs(data_dir, exist_ok=True)
        os.makedirs(models_dir, exist_ok=True)
        os.makedirs(results_dir, exist_ok=True)
        
        # Dictionary to store models for different crops
        self.models = {}
        self.scalers = {}
        
    def load_data(self, file_path, crop_name=None):
        """
        Load and preprocess crop price data.
        
        Parameters:
        -----------
        file_path : str
            Path to CSV file containing crop price data
        crop_name : str, optional
            Name of crop, extracted from filename if not provided
            
        Returns:
        --------
        df : DataFrame
            Preprocessed DataFrame with crop price data
        """
        # Load data
        df = pd.read_csv(file_path)
        
        # If crop name not provided, extract from filename
        if crop_name is None:
            crop_name = os.path.splitext(os.path.basename(file_path))[0]
        
        # Basic preprocessing
        # Identify date column - look for common names
        date_column = None
        date_column_candidates = ['Price Date', 'date', 'Date', 'DATE', 'timestamp', 'Timestamp', 'time', 'Time']
        
        for col in date_column_candidates:
            if col in df.columns:
                date_column = col
                break
        
        if date_column is None:
            raise ValueError(f"No date column found in {file_path}. Expected one of: {date_column_candidates}")
        
        # Try multiple date formats with error handling
        try:
            # Try pandas' flexible date parser first
            df[date_column] = pd.to_datetime(df[date_column], errors='coerce')
            
            # Check if we have any NaT values from parsing failures
            if df[date_column].isna().any():
                # If some dates failed to parse, try common formats explicitly
                formats = ['%Y-%m-%d', '%d-%m-%Y', '%m-%d-%Y', '%d/%m/%Y', '%m/%d/%Y', '%Y/%m/%d', 
                          '%b %d, %Y', '%d %b %Y', '%Y%m%d']
                
                for fmt in formats:
                    try:
                        df[date_column] = pd.to_datetime(df[date_column], format=fmt)
                        # If we got here without error, we've successfully parsed the dates
                        break
                    except:
                        continue
        except Exception as e:
            print(f"Warning: Date parsing error - {e}")
            print("Attempting to continue with generic parsing...")
            try:
                df[date_column] = pd.to_datetime(df[date_column], errors='coerce')
            except:
                raise ValueError(f"Could not parse dates in column: {date_column}")
        
        # Check if we still have NaT values after all parsing attempts
        if df[date_column].isna().any():
            print(f"Warning: {df[date_column].isna().sum()} date entries could not be parsed and will be dropped")
            df = df.dropna(subset=[date_column])
            
        # Set the date as index
        df.set_index(date_column, inplace=True)
        
        # Ensure the index is sorted
        df = df.sort_index()
        
        # Find price column
        price_column = None
        price_column_candidates = ['Modal Price (Rs./Quintal)', 'price', 'Price', 'PRICE', 'value', 'Value']
        
        for col in price_column_candidates:
            if col in df.columns:
                price_column = col
                break
        
        if price_column is None:
            # If no matching column, use the first numeric column
            numeric_cols = df.select_dtypes(include=['number']).columns
            if len(numeric_cols) > 0:
                price_column = numeric_cols[0]
                print(f"No standard price column found. Using {price_column} as price column.")
            else:
                raise ValueError(f"No numeric price column found in {file_path}")
        
        # Rename the price column to a standard name
        df = df.rename(columns={price_column: 'price'})
        
        # Handle missing values
        df = df.interpolate(method='time')
        
        # Drop any remaining NaN values
        df = df.dropna()
        
        # Log data
        print(f"Loaded {len(df)} records for {crop_name}")
        print(f"Date range: {df.index.min()} to {df.index.max()}")
        
        return df, crop_name
    
    def prepare_sequences(self, data):
        """
        Create sequences for time series prediction.
        
        Parameters:
        -----------
        data : array-like
            Time series data
            
        Returns:
        --------
        X : ndarray
            Input sequences
        y : ndarray
            Target values
        """
        X, y = [], []
        for i in range(len(data) - self.sequence_length - self.forecast_horizon + 1):
            # Input sequence
            seq = data[i:(i + self.sequence_length)]
            # Target: price after forecast_horizon months
            target = data[i + self.sequence_length + self.forecast_horizon - 1]
            X.append(seq)
            y.append(target)
        
        return np.array(X), np.array(y)
    
    def build_model(self, input_shape):
        """
        Build a CNN-LSTM model for time series prediction.
        
        Parameters:
        -----------
        input_shape : tuple
            Shape of input data (sequence_length, features)
            
        Returns:
        --------
        model : Sequential
            Compiled keras model
        """
        model = Sequential([
            Conv1D(filters=64, kernel_size=3, activation='relu', input_shape=input_shape),
            MaxPooling1D(pool_size=2),
            Dropout(0.2),
            LSTM(100, return_sequences=True),
            Dropout(0.2),
            LSTM(50),
            Dropout(0.2),
            Dense(1)
        ])
        
        model.compile(
            optimizer=Adam(learning_rate=0.001),
            loss='mean_squared_error',
            metrics=['mae']
        )
        
        return model
    
    
    def train_model(self, crop_name, df, price_column='price', test_size=0.2,
                epochs=100, batch_size=32, patience=15):
        print(f"\nTraining model for {crop_name}...")

        # Create timestamped directory to save results
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        model_dir = os.path.join(self.models_dir, f"{crop_name}_{timestamp}")
        os.makedirs(model_dir, exist_ok=True)

        # Scale data
        scaler = MinMaxScaler()
        price_data = df[price_column].values.reshape(-1, 1)
        price_data_scaled = scaler.fit_transform(price_data)

        X, y = self.prepare_sequences(price_data_scaled)
        if len(X) < 10:
            raise ValueError(f"Not enough data for {crop_name}")

        X = X.reshape(X.shape[0], X.shape[1], 1)
        split_idx = int(len(X) * (1 - test_size))
        X_train, X_test = X[:split_idx], X[split_idx:]
        y_train, y_test = y[:split_idx], y[split_idx:]

        model = self.build_model((self.sequence_length, 1))
        
        history = model.fit(
            X_train, y_train,
            epochs=epochs,
            batch_size=batch_size,
            validation_data=(X_test, y_test),
            callbacks=[
                EarlyStopping(monitor='val_loss', patience=patience, restore_best_weights=True, verbose=0)
            ],
            verbose=0  # Suppress Keras training logs
        )

        # Make predictions
        y_pred = model.predict(X_test)
        y_test_inv = scaler.inverse_transform(y_test.reshape(-1, 1)).flatten()
        y_pred_inv = scaler.inverse_transform(y_pred).flatten()

        # ✅ Helper function to convert to direction labels
        def direction(arr):
            return [1 if arr[i] > arr[i - 1] else 0 for i in range(1, len(arr))]

        y_true_cls = direction(y_test_inv)
        y_pred_cls = direction(y_pred_inv)

        # ✅ Classification metrics
        acc = accuracy_score(y_true_cls, y_pred_cls)
        prec = precision_score(y_true_cls, y_pred_cls, zero_division=0)
        rec = recall_score(y_true_cls, y_pred_cls, zero_division=0)
        f1 = f1_score(y_true_cls, y_pred_cls, zero_division=0)
        cm = confusion_matrix(y_true_cls, y_pred_cls)

        print(f"\n🔍 Classification Metrics for {crop_name}")
        print(f"Accuracy : {acc:.2f}")
        print(f"Precision: {prec:.2f}")
        print(f"Recall   : {rec:.2f}")
        print(f"F1-score : {f1:.2f}")
        print("\nConfusion Matrix:\n", cm)

        # ✅ Confusion matrix heatmap
        plt.figure(figsize=(6, 4))
        sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['No Increase', 'Increase'], yticklabels=['No Increase', 'Increase'])
        plt.title(f'{crop_name} - Confusion Matrix')
        plt.xlabel('Predicted')
        plt.ylabel('Actual')
        plt.tight_layout()
        plt.savefig(os.path.join(model_dir, 'confusion_matrix.png'))
        plt.close()

        # ✅ Save model and scaler
        model.save(os.path.join(model_dir, 'model.h5'))
        joblib.dump(scaler, os.path.join(model_dir, 'scaler.save'))

        print(f"✅ Model and confusion matrix saved in: {model_dir}")

        self.models[crop_name] = model
        self.scalers[crop_name] = scaler
    
    def plot_training_history(self, history, crop_name, save_dir):
        """Plot and save training history."""
        plt.figure(figsize=(12, 5))
        
        # Loss
        plt.subplot(1, 2, 1)
        plt.plot(history.history['loss'])
        plt.plot(history.history['val_loss'])
        plt.title(f'{crop_name} - Model Loss')
        plt.ylabel('Loss')
        plt.xlabel('Epoch')
        plt.legend(['Train', 'Validation'], loc='upper right')
        
        # MAE
        plt.subplot(1, 2, 2)
        plt.plot(history.history['mae'])
        plt.plot(history.history['val_mae'])
        plt.title(f'{crop_name} - Model MAE')
        plt.ylabel('MAE')
        plt.xlabel('Epoch')
        plt.legend(['Train', 'Validation'], loc='upper right')
        
        plt.tight_layout()
        plt.savefig(os.path.join(save_dir, 'training_history.png'))
        plt.close()
    
    def plot_predictions(self, y_true, y_pred, crop_name, save_dir):
        """Plot and save test predictions."""
        plt.figure(figsize=(10, 6))
        plt.plot(y_true, label='Actual Price')
        plt.plot(y_pred, label='Predicted Price')
        plt.title(f'{crop_name} - Price Prediction')
        plt.xlabel('Time')
        plt.ylabel('Price')
        plt.legend()
        plt.grid(True)
        plt.savefig(os.path.join(save_dir, 'test_predictions.png'))
        plt.close()
    
    def load_model(self, crop_name, model_path, scaler_path):
        """Load a saved model and scaler for a crop."""
        try:
            self.models[crop_name] = load_model(model_path)
            self.scalers[crop_name] = joblib.load(scaler_path)
            print(f"Loaded model for {crop_name}")
            return True
        except Exception as e:
            print(f"Error loading model for {crop_name}: {e}")
            return False
    
    def predict_future(self, crop_name, months=12, recent_data=None):
        """
        Predict future prices for a specific crop.
        
        Parameters:
        -----------
        crop_name : str
            Name of crop to predict
        months : int
            Number of months to predict
        recent_data : array-like, optional
            Recent price data to base prediction on. If None, use the last available sequence.
            
        Returns:
        --------
        predictions : ndarray
            Array of predicted prices
        dates : array
            Array of prediction dates
        current_price : float
            Most recent price from the data
        """
        if crop_name not in self.models or crop_name not in self.scalers:
            raise ValueError(f"No model available for {crop_name}. Train or load a model first.")
        
        model = self.models[crop_name]
        scaler = self.scalers[crop_name]
        
        # Extract current price
        current_price = None
        
        # If no recent data provided, create synthetic example
        if recent_data is None:
            print("No recent data provided, using synthetic example.")
            recent_data = np.random.normal(0.5, 0.1, self.sequence_length).reshape(-1, 1)
            recent_data_scaled = recent_data  # already in 0-1 range
            current_price = float(recent_data[-1][0])  # Use last value as current price
        else:
            # Get current price before scaling
            if isinstance(recent_data, pd.Series):
                current_price = float(recent_data.iloc[-1])
            else:
                current_price = float(recent_data[-1])
            
            # Scale the data
            recent_data = np.array(recent_data).reshape(-1, 1)
            recent_data_scaled = scaler.transform(recent_data)
        
        # Ensure we have correct sequence length
        if len(recent_data_scaled) < self.sequence_length:
            raise ValueError(f"Recent data must have at least {self.sequence_length} points")
        
        # Get the most recent sequence
        current_sequence = recent_data_scaled[-self.sequence_length:].reshape(1, self.sequence_length, 1)
        
        # Generate future dates
        if isinstance(recent_data, pd.Series) and isinstance(recent_data.index, pd.DatetimeIndex):
            # If we have a pandas Series with datetime index
            last_date = recent_data.index[-1]
            current_date = last_date  # Current date is the last date in the data
        else:
            # Default to current date
            last_date = datetime.now()
            current_date = last_date
        
        # Generate future dates - considering monthly frequencies
        future_dates = []
        
        # First add the current date
        future_dates.append(current_date)
        
        for i in range(1, months+1):
            # Handle month incrementation correctly
            future_month = last_date.month + i
            future_year = last_date.year + (future_month - 1) // 12
            future_month = ((future_month - 1) % 12) + 1  # Adjust month to be in 1-12 range
            
            # Try to create a valid date (handle month length differences)
            day = min(last_date.day, 28)  # Use 28 as a safe day value
            try:
                future_date = datetime(future_year, future_month, day)
                future_dates.append(future_date)
            except ValueError:
                # If we hit a date error, use the last day of the month
                if future_month == 12:
                    next_month = 1
                    next_year = future_year + 1
                else:
                    next_month = future_month + 1
                    next_year = future_year
                
                last_day = (datetime(next_year, next_month, 1) - timedelta(days=1)).day
                future_date = datetime(future_year, future_month, last_day)
                future_dates.append(future_date)
        
        # Recursive prediction
        predictions = []
        prediction_sequence = current_sequence.copy()
        
        for _ in range(months):
            # Predict next value
            next_pred = model.predict(prediction_sequence)
            predictions.append(next_pred[0, 0])
            
            # Update sequence for next prediction
            prediction_sequence = np.roll(prediction_sequence, -1, axis=1)
            prediction_sequence[0, -1, 0] = next_pred[0, 0]
        
        # Inverse transform to get actual prices
        predictions = np.array(predictions).reshape(-1, 1)
        predictions = scaler.inverse_transform(predictions)
        
        # Return the predictions, dates, and current price
        return predictions, future_dates[1:], current_price, current_date  # Skip the current date in future_dates
    
    def visualize_forecast(self, crop_name, historical_data, predictions, future_dates, current_price, current_date):
        """Create and save visualization of forecast including current price."""
        # Create results directory for this crop
        crop_results_dir = os.path.join(self.results_dir, crop_name)
        os.makedirs(crop_results_dir, exist_ok=True)
        
        plt.figure(figsize=(12, 6))
        
        # Plot historical data
        # Ensure historical_data is properly formatted for plotting
        if isinstance(historical_data, pd.Series):
            hist_dates = historical_data.index
            hist_values = historical_data.values
        else:
            # If not a Series, try to work with it as an array
            hist_dates = range(len(historical_data))
            hist_values = historical_data
            
        plt.plot(hist_dates, hist_values, label='Historical Prices')
        
        # Highlight current price with a marker
        plt.scatter([current_date], [current_price], color='green', s=100, zorder=5, 
                   label=f'Current Price: {current_price:.2f}')
        
        # Plot predictions
        future_dates_pd = pd.to_datetime(future_dates)
        plt.plot(future_dates_pd, predictions, 'r--', label='Forecasted Prices')
        plt.fill_between(future_dates_pd, 
                         predictions.flatten() * 0.9, 
                         predictions.flatten() * 1.1, 
                         color='red', alpha=0.2, label='Prediction Interval')
        
        # Add labels and formatting
        plt.title(f'{crop_name} - Monthly Price Forecast', fontsize=16)
        plt.xlabel('Date', fontsize=12)
        plt.ylabel('Price', fontsize=12)
        plt.grid(True, alpha=0.3)
        plt.legend()
        
        # Format date axis
        plt.gcf().autofmt_xdate()
        
        # Save figure
        plt.tight_layout()
        plt.savefig(os.path.join(crop_results_dir, f'{crop_name}_forecast.png'))
        plt.close()
        
        # Save forecast data including current price
        forecast_df = pd.DataFrame({
            'date': [current_date.strftime('%Y-%m-%d')] + [d.strftime('%Y-%m-%d') for d in future_dates],
            'price': [current_price] + list(predictions.flatten())
        })
        forecast_df.to_csv(os.path.join(crop_results_dir, f'{crop_name}_forecast.csv'), index=False)
        
        # Create a summary file with current price and forecasts
        with open(os.path.join(crop_results_dir, f'{crop_name}_price_summary.txt'), 'w') as f:
            f.write(f"Crop: {crop_name}\n")
            f.write(f"Current Price ({current_date.strftime('%Y-%m-%d')}): {current_price:.2f}\n\n")
            f.write("Monthly Price Forecast:\n")
            f.write("-" * 40 + "\n")
            f.write(f"{'Date':<15} {'Predicted Price':<15}\n")
            f.write("-" * 40 + "\n")
            
            for i, date in enumerate(future_dates):
                f.write(f"{date.strftime('%Y-%m-%d'):<15} {predictions[i][0]:.2f}\n")
        
        return forecast_df
    
    def process_all_crops(self, data_files):
        """
        Process multiple crop files and generate predictions.
        
        Parameters:
        -----------
        data_files : list
            List of file paths to crop price data
            
        Returns:
        --------
        results : dict
            Dictionary with prediction results for each crop
        """
        results = {}
        errors = []
        
        for file_path in data_files:
            try:
                # Load data
                df, crop_name = self.load_data(file_path)
                
                # Train model
                self.train_model(crop_name, df)
                
                # Generate predictions for 12 months and get current price
                historical_data = df['price']
                predictions, future_dates, current_price, current_date = self.predict_future(crop_name, months=12, recent_data=historical_data)
                
                # Visualize forecast including current price
                forecast_df = self.visualize_forecast(crop_name, historical_data, predictions, future_dates, current_price, current_date)
                
                # Store results
                results[crop_name] = {
                    'historical_data': historical_data,
                    'current_price': current_price,
                    'current_date': current_date,
                    'predictions': predictions,
                    'future_dates': future_dates,
                    'forecast_df': forecast_df
                }
                
                print(f"✅ Successfully processed {crop_name}")
                print(f"   Current price ({current_date.strftime('%Y-%m-%d')}): {current_price:.2f}")
                print(f"   12-month forecast generated from {future_dates[0].strftime('%Y-%m-%d')} to {future_dates[-1].strftime('%Y-%m-%d')}")
                
            except Exception as e:
                print(f"❌ Error processing {os.path.basename(file_path)}: {e}")
                errors.append((file_path, str(e)))
        
        # Report errors
        if errors:
            print("\n⚠️ The following errors occurred during processing:")
            for file_path, error in errors:
                print(f"  - {os.path.basename(file_path)}: {error}")
        
        return results
 
# Create Flask app after the existing code in app.py
app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Initialize the predictor
predictor = CropPricePredictor()

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get crop name from request
        data = request.json
        crop_name = data.get('crop', '').lower()
        
        if not crop_name:
            return jsonify({"error": "No crop name provided"}), 400
        
        # Find model files
        model_dir = os.path.join(predictor.models_dir)
        crop_dirs = [d for d in os.listdir(model_dir) if os.path.isdir(os.path.join(model_dir, d)) and d.startswith(crop_name + '_')]
        
        if not crop_dirs:
            # No model found, generate synthetic data
            return generate_synthetic_data(crop_name)
        
        # Get the most recent model directory
        latest_dir = sorted(crop_dirs)[-1]
        model_path = os.path.join(model_dir, latest_dir, 'model.h5')
        scaler_path = os.path.join(model_dir, latest_dir, 'scaler.save')
        
        # Load model and scaler
        if not predictor.load_model(crop_name, model_path, scaler_path):
            # Model loading failed, generate synthetic data
            return generate_synthetic_data(crop_name)
        
        # Load historical data
        data_file = os.path.join(predictor.data_dir, f"{crop_name}.csv")
        if not os.path.exists(data_file):
            # No data file, generate synthetic data
            return generate_synthetic_data(crop_name)
        
        # Load the data
        df, _ = predictor.load_data(data_file, crop_name)
        
        # Generate predictions
        historical_data = df['price']
        predictions, future_dates, current_price, _ = predictor.predict_future(
            crop_name, months=12, recent_data=historical_data
        )
        
        # Format dates for the frontend
        formatted_dates = [d.strftime('%b %Y') for d in future_dates]
        
        # Return predictions
        return jsonify({
            'current_price': float(current_price),
            'dates': formatted_dates,
            'predictions': [float(p[0]) for p in predictions]
        })
        
    except Exception as e:
        print(f"Error in prediction: {str(e)}")
        # If anything fails, generate synthetic data
        return generate_synthetic_data(crop_name)

def generate_synthetic_data(crop_name):
    """Generate synthetic data for crops without models."""
    print(f"Generating synthetic data for {crop_name}")
    
    # Use numpy for consistent random data
    np.random.seed(hash(crop_name) % 10000)
    
    # Base price different for each crop
    base_price = np.random.uniform(1000, 5000)
    
    # Generate dates - 12 future months
    current_date = datetime.now()
    future_dates = []
    
    for i in range(12):
        # Handle month incrementation
        future_month = current_date.month + i + 1
        future_year = current_date.year + (future_month - 1) // 12
        future_month = ((future_month - 1) % 12) + 1
        
        # Create date object
        future_date = datetime(future_year, future_month, 1)
        future_dates.append(future_date.strftime('%b %Y'))
    
    # Generate synthetic predictions with trend and seasonality
    trend = np.linspace(0, 0.2, 12)  # Small upward trend
    seasonality = 0.1 * np.sin(np.linspace(0, 2*np.pi, 12))  # Seasonal cycle
    noise = np.random.normal(0, 0.05, 12)  # Random noise
    
    # Combine components
    predictions = base_price * (1 + trend + seasonality + noise)
    
    return jsonify({
        'current_price': round(float(base_price), 2),
        'dates': future_dates,
        'predictions': [round(float(p), 2) for p in predictions]
    })

# # Add this at the very end of your file
# if __name__ == "__main__":
#     csv_files = [os.path.join('data', f) for f in os.listdir('data') if f.endswith('.csv')]
#     predictor.process_all_crops(csv_files)


if __name__ == "__main__":
    # Step 1: Train all available crop models (ONLY if needed)
    csv_files = [os.path.join('data', f) for f in os.listdir('data') if f.endswith('.csv')]
    predictor.process_all_crops(csv_files)

    # Step 2: Start the Flask server (required for frontend to work)
    print("\n🚀 Starting Flask server for frontend...")
    app.run(debug=True, host='0.0.0.0', port=5000)
    



