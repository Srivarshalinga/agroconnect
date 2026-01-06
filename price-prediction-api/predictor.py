
# predictor.py
import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from datetime import datetime, timedelta
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv1D, MaxPooling1D, LSTM, Dense
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau
from sklearn.preprocessing import MinMaxScaler
import joblib

class CropPricePredictor:
    def __init__(self, crop_name):
        self.crop_name = crop_name.lower()
        self.data_path = f"datasets/{self.crop_name}.csv"
        self.model_path = f"model/{self.crop_name}_model.h5"
        self.scaler_path = f"model/{self.crop_name}_scaler.gz"
        self.result_path = f"results/{self.crop_name}_forecast.png"
        os.makedirs("model", exist_ok=True)
        os.makedirs("results", exist_ok=True)

    def load_and_preprocess_data(self):
        df = pd.read_csv(self.data_path)
        df['date'] = pd.to_datetime(df['date'])
        df.set_index('date', inplace=True)
        df = df[['price']].dropna()

        scaler = MinMaxScaler()
        scaled = scaler.fit_transform(df)
        joblib.dump(scaler, self.scaler_path)

        sequence_length = 12
        X, y = [], []
        for i in range(sequence_length, len(scaled)):
            X.append(scaled[i-sequence_length:i])
            y.append(scaled[i])
        return np.array(X), np.array(y), scaler, df

    def build_model(self, input_shape):
        model = Sequential([
            Conv1D(64, 3, activation='relu', input_shape=input_shape),
            MaxPooling1D(2),
            LSTM(64),
            Dense(1)
        ])
        model.compile(optimizer='adam', loss='mse', metrics=['mae'])
        return model

    def train_model(self, X, y):
        model = self.build_model((X.shape[1], X.shape[2]))
        early_stop = EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)
        reduce_lr = ReduceLROnPlateau(patience=3)
        model.fit(X, y, validation_split=0.2, epochs=100, batch_size=16,
                  callbacks=[early_stop, reduce_lr], verbose=1)
        model.save(self.model_path)
        return model

    def evaluate(self, model, X, y, scaler):
        pred = model.predict(X)
        pred = scaler.inverse_transform(pred)
        actual = scaler.inverse_transform(y)
        mae = mean_absolute_error(actual, pred)
        rmse = np.sqrt(mean_squared_error(actual, pred))
        r2 = r2_score(actual, pred)
        return mae, rmse, r2

    def forecast_future(self, model, X_last, scaler):
        future = []
        current_input = X_last[-1:]
        for _ in range(12):
            pred = model.predict(current_input)
            future.append(pred[0][0])
            current_input = np.append(current_input[:, 1:, :], [[pred[0]]], axis=1)
        return scaler.inverse_transform(np.array(future).reshape(-1, 1)).flatten()

    def plot_forecast(self, history, forecast):
        dates = list(history.index[-12:]) + [history.index[-1] + timedelta(days=30*(i+1)) for i in range(12)]
        actual = history['price'].values[-12:]
        forecast = np.concatenate([actual, forecast])
        plt.figure(figsize=(12, 6))
        plt.plot(dates, forecast, marker='o')
        plt.axvline(x=dates[11], color='red', linestyle='--')
        plt.title(f"Forecast for {self.crop_name.title()}")
        plt.xlabel("Date")
        plt.ylabel("Price")
        plt.grid(True)
        plt.savefig(self.result_path)
        plt.close()

    def run(self):
        X, y, scaler, df = self.load_and_preprocess_data()
        model = self.train_model(X, y)
        mae, rmse, r2 = self.evaluate(model, X, y, scaler)
        forecast = self.forecast_future(model, X, scaler)
        self.plot_forecast(df, forecast)
        current_price = float(df.iloc[-1].price)
        return {
            "crop": self.crop_name,
            "current_price": current_price,
            "forecast": forecast.tolist(),
            "visualization_path": self.result_path,
            "evaluation": {
                "mae": mae,
                "rmse": rmse,
                "r2": r2
            }
        }




# # crop_price_prediction.py

# import numpy as np
# import pandas as pd
# import matplotlib.pyplot as plt
# import seaborn as sns
# from datetime import datetime, timedelta
# import os
# import joblib
# from sklearn.preprocessing import MinMaxScaler
# from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
# from tensorflow.keras.models import Sequential, load_model
# from tensorflow.keras.layers import Conv1D, MaxPooling1D, LSTM, Dropout, Dense
# from tensorflow.keras.optimizers import Adam
# from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau

# # Set seeds for reproducibility
# import tensorflow as tf
# import random
# np.random.seed(42)
# tf.random.set_seed(42)
# random.seed(42)

# class CropPricePredictor:
#     def __init__(self, data_dir='data', models_dir='models', results_dir='results', 
#                  sequence_length=12, forecast_horizon=3):
#         """
#         Initialize the crop price prediction system.
        
#         Parameters:
#         -----------
#         data_dir : str
#             Directory containing crop price data
#         models_dir : str
#             Directory to save trained models
#         results_dir : str
#             Directory to save prediction results and visualizations
#         sequence_length : int
#             Number of previous months to use for prediction
#         forecast_horizon : int
#             Number of future months to predict
#         """
#         self.data_dir = data_dir
#         self.models_dir = models_dir
#         self.results_dir = results_dir
#         self.sequence_length = sequence_length
#         self.forecast_horizon = forecast_horizon
        
#         # Create necessary directories
#         os.makedirs(data_dir, exist_ok=True)
#         os.makedirs(models_dir, exist_ok=True)
#         os.makedirs(results_dir, exist_ok=True)
        
#         # Dictionary to store models for different crops
#         self.models = {}
#         self.scalers = {}
        
#     def load_data(self, file_path, crop_name=None):
#         """
#         Load and preprocess crop price data.
        
#         Parameters:
#         -----------
#         file_path : str
#             Path to CSV file containing crop price data
#         crop_name : str, optional
#             Name of crop, extracted from filename if not provided
            
#         Returns:
#         --------
#         df : DataFrame
#             Preprocessed DataFrame with crop price data
#         """
#         # Load data
#         df = pd.read_csv(file_path)
        
#         # If crop name not provided, extract from filename
#         if crop_name is None:
#             crop_name = os.path.splitext(os.path.basename(file_path))[0]
        
#         # Basic preprocessing
#         # Identify date column - look for common names
#         date_column = None
#         date_column_candidates = ['Price Date', 'date', 'Date', 'DATE', 'timestamp', 'Timestamp', 'time', 'Time']
        
#         for col in date_column_candidates:
#             if col in df.columns:
#                 date_column = col
#                 break
        
#         if date_column is None:
#             raise ValueError(f"No date column found in {file_path}. Expected one of: {date_column_candidates}")
        
#         # Try multiple date formats with error handling
#         try:
#             # Try pandas' flexible date parser first
#             df[date_column] = pd.to_datetime(df[date_column], errors='coerce')
            
#             # Check if we have any NaT values from parsing failures
#             if df[date_column].isna().any():
#                 # If some dates failed to parse, try common formats explicitly
#                 formats = ['%Y-%m-%d', '%d-%m-%Y', '%m-%d-%Y', '%d/%m/%Y', '%m/%d/%Y', '%Y/%m/%d', 
#                           '%b %d, %Y', '%d %b %Y', '%Y%m%d']
                
#                 for fmt in formats:
#                     try:
#                         df[date_column] = pd.to_datetime(df[date_column], format=fmt)
#                         # If we got here without error, we've successfully parsed the dates
#                         break
#                     except:
#                         continue
#         except Exception as e:
#             print(f"Warning: Date parsing error - {e}")
#             print("Attempting to continue with generic parsing...")
#             try:
#                 df[date_column] = pd.to_datetime(df[date_column], errors='coerce')
#             except:
#                 raise ValueError(f"Could not parse dates in column: {date_column}")
        
#         # Check if we still have NaT values after all parsing attempts
#         if df[date_column].isna().any():
#             print(f"Warning: {df[date_column].isna().sum()} date entries could not be parsed and will be dropped")
#             df = df.dropna(subset=[date_column])
            
#         # Set the date as index
#         df.set_index(date_column, inplace=True)
        
#         # Ensure the index is sorted
#         df = df.sort_index()
        
#         # Find price column
#         price_column = None
#         price_column_candidates = ['Modal Price (Rs./Quintal)', 'price', 'Price', 'PRICE', 'value', 'Value']
        
#         for col in price_column_candidates:
#             if col in df.columns:
#                 price_column = col
#                 break
        
#         if price_column is None:
#             # If no matching column, use the first numeric column
#             numeric_cols = df.select_dtypes(include=['number']).columns
#             if len(numeric_cols) > 0:
#                 price_column = numeric_cols[0]
#                 print(f"No standard price column found. Using {price_column} as price column.")
#             else:
#                 raise ValueError(f"No numeric price column found in {file_path}")
        
#         # Rename the price column to a standard name
#         df = df.rename(columns={price_column: 'price'})
        
#         # Handle missing values
#         df = df.interpolate(method='time')
        
#         # Drop any remaining NaN values
#         df = df.dropna()
        
#         # Log data
#         print(f"Loaded {len(df)} records for {crop_name}")
#         print(f"Date range: {df.index.min()} to {df.index.max()}")
        
#         return df, crop_name
    
#     def prepare_sequences(self, data):
#         """
#         Create sequences for time series prediction.
        
#         Parameters:
#         -----------
#         data : array-like
#             Time series data
            
#         Returns:
#         --------
#         X : ndarray
#             Input sequences
#         y : ndarray
#             Target values
#         """
#         X, y = [], []
#         for i in range(len(data) - self.sequence_length - self.forecast_horizon + 1):
#             # Input sequence
#             seq = data[i:(i + self.sequence_length)]
#             # Target: price after forecast_horizon months
#             target = data[i + self.sequence_length + self.forecast_horizon - 1]
#             X.append(seq)
#             y.append(target)
        
#         return np.array(X), np.array(y)
    
#     def build_model(self, input_shape):
#         """
#         Build a CNN-LSTM model for time series prediction.
        
#         Parameters:
#         -----------
#         input_shape : tuple
#             Shape of input data (sequence_length, features)
            
#         Returns:
#         --------
#         model : Sequential
#             Compiled keras model
#         """
#         model = Sequential([
#             Conv1D(filters=64, kernel_size=3, activation='relu', input_shape=input_shape),
#             MaxPooling1D(pool_size=2),
#             Dropout(0.2),
#             LSTM(100, return_sequences=True),
#             Dropout(0.2),
#             LSTM(50),
#             Dropout(0.2),
#             Dense(1)
#         ])
        
#         model.compile(
#             optimizer=Adam(learning_rate=0.001),
#             loss='mean_squared_error',
#             metrics=['mae']
#         )
        
#         return model
    
#     def train_model(self, crop_name, df, price_column='price', test_size=0.2,
#                    epochs=100, batch_size=32, patience=15):
#         """
#         Train a model for a specific crop.
        
#         Parameters:
#         -----------
#         crop_name : str
#             Name of the crop
#         df : DataFrame
#             DataFrame containing price data
#         price_column : str
#             Column containing price data
#         test_size : float
#             Proportion of data to use for testing
#         epochs : int
#             Maximum number of training epochs
#         batch_size : int
#             Batch size for training
#         patience : int
#             Patience for early stopping
            
#         Returns:
#         --------
#         history : History
#             Training history
#         """
#         # Create timestamp for model versioning
#         timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
#         model_dir = os.path.join(self.models_dir, f"{crop_name}_{timestamp}")
#         os.makedirs(model_dir, exist_ok=True)
        
#         # Ensure price column exists
#         if price_column not in df.columns:
#             raise ValueError(f"Price column '{price_column}' not found in dataframe. Available columns: {df.columns.tolist()}")
        
#         # Normalize data
#         scaler = MinMaxScaler(feature_range=(0, 1))
#         price_data = df[price_column].values.reshape(-1, 1)
#         price_data_scaled = scaler.fit_transform(price_data)
        
#         # Create sequences
#         X, y = self.prepare_sequences(price_data_scaled)
        
#         # Check if we have enough data
#         if len(X) < 10:
#             raise ValueError(f"Not enough data points for {crop_name} after sequence preparation. Need at least 10, but got {len(X)}")
        
#         # Reshape for CNN (samples, timesteps, features)
#         X = X.reshape(X.shape[0], X.shape[1], 1)
        
#         # Split data
#         split_idx = int(len(X) * (1 - test_size))
#         X_train, X_test = X[:split_idx], X[split_idx:]
#         y_train, y_test = y[:split_idx], y[split_idx:]
        
#         # Build model
#         model = self.build_model((self.sequence_length, 1))
#         model.summary()
        
#         # Callbacks
#         callbacks = [
#             EarlyStopping(
#                 monitor='val_loss',
#                 patience=patience,
#                 restore_best_weights=True,
#                 verbose=1
#             ),
#             ModelCheckpoint(
#                 filepath=os.path.join(model_dir, 'best_model.h5'),
#                 monitor='val_loss',
#                 save_best_only=True,
#                 verbose=1
#             ),
#             ReduceLROnPlateau(
#                 monitor='val_loss',
#                 factor=0.5,
#                 patience=patience // 3,
#                 min_lr=1e-6,
#                 verbose=1
#             )
#         ]
        
#         # Train model
#         history = model.fit(
#             X_train, y_train,
#             epochs=epochs,
#             batch_size=batch_size,
#             validation_data=(X_test, y_test),
#             callbacks=callbacks,
#             verbose=1
#         )
        
#         # Evaluate model
#         y_pred = model.predict(X_test)
#         # Inverse transform
#         y_test_inv = scaler.inverse_transform(y_test.reshape(-1, 1))
#         y_pred_inv = scaler.inverse_transform(y_pred)
        
#         # Calculate metrics
#         mae = mean_absolute_error(y_test_inv, y_pred_inv)
#         mse = mean_squared_error(y_test_inv, y_pred_inv)
#         rmse = np.sqrt(mse)
#         r2 = r2_score(y_test_inv, y_pred_inv)
        
#         print(f"\nEvaluation Metrics for {crop_name}:")
#         print(f"MAE: {mae:.2f}")
#         print(f"RMSE: {rmse:.2f}")
#         print(f"R²: {r2:.4f}")
        
#         # Plot results
#         self.plot_training_history(history, crop_name, model_dir)
#         self.plot_predictions(y_test_inv, y_pred_inv, crop_name, model_dir)
        
#         # Save model and scaler
#         model.save(os.path.join(model_dir, 'model.h5'))
#         joblib.dump(scaler, os.path.join(model_dir, 'scaler.save'))
        
#         # Save metadata about the model
#         with open(os.path.join(model_dir, 'model_metadata.txt'), 'w') as f:
#             f.write(f"Crop: {crop_name}\n")
#             f.write(f"Training date: {datetime.now().strftime('%Y-%m-%d')}\n")
#             f.write(f"Sequence length: {self.sequence_length}\n")
#             f.write(f"Forecast horizon: {self.forecast_horizon}\n")
#             f.write(f"Data range: {df.index.min()} to {df.index.max()}\n")
#             f.write(f"Number of training samples: {len(X_train)}\n")
#             f.write(f"Number of test samples: {len(X_test)}\n")
#             f.write(f"MAE: {mae:.2f}\n")
#             f.write(f"RMSE: {rmse:.2f}\n")
#             f.write(f"R²: {r2:.4f}\n")
        
#         # Store in memory
#         self.models[crop_name] = model
#         self.scalers[crop_name] = scaler
        
#         return history
    
#     def plot_training_history(self, history, crop_name, save_dir):
#         """Plot and save training history."""
#         plt.figure(figsize=(12, 5))
        
#         # Loss
#         plt.subplot(1, 2, 1)
#         plt.plot(history.history['loss'])
#         plt.plot(history.history['val_loss'])
#         plt.title(f'{crop_name} - Model Loss')
#         plt.ylabel('Loss')
#         plt.xlabel('Epoch')
#         plt.legend(['Train', 'Validation'], loc='upper right')
        
#         # MAE
#         plt.subplot(1, 2, 2)
#         plt.plot(history.history['mae'])
#         plt.plot(history.history['val_mae'])
#         plt.title(f'{crop_name} - Model MAE')
#         plt.ylabel('MAE')
#         plt.xlabel('Epoch')
#         plt.legend(['Train', 'Validation'], loc='upper right')
        
#         plt.tight_layout()
#         plt.savefig(os.path.join(save_dir, 'training_history.png'))
#         plt.close()
    
#     def plot_predictions(self, y_true, y_pred, crop_name, save_dir):
#         """Plot and save test predictions."""
#         plt.figure(figsize=(10, 6))
#         plt.plot(y_true, label='Actual Price')
#         plt.plot(y_pred, label='Predicted Price')
#         plt.title(f'{crop_name} - Price Prediction')
#         plt.xlabel('Time')
#         plt.ylabel('Price')
#         plt.legend()
#         plt.grid(True)
#         plt.savefig(os.path.join(save_dir, 'test_predictions.png'))
#         plt.close()
    
#     def load_model(self, crop_name, model_path, scaler_path):
#         """Load a saved model and scaler for a crop."""
#         try:
#             self.models[crop_name] = load_model(model_path)
#             self.scalers[crop_name] = joblib.load(scaler_path)
#             print(f"Loaded model for {crop_name}")
#             return True
#         except Exception as e:
#             print(f"Error loading model for {crop_name}: {e}")
#             return False
    
#     def predict_future(self, crop_name, months=6, recent_data=None):
#         """
#         Predict future prices for a specific crop.
        
#         Parameters:
#         -----------
#         crop_name : str
#             Name of crop to predict
#         months : int
#             Number of months to predict
#         recent_data : array-like, optional
#             Recent price data to base prediction on. If None, use the last available sequence.
            
#         Returns:
#         --------
#         predictions : ndarray
#             Array of predicted prices
#         dates : array
#             Array of prediction dates
#         """
#         if crop_name not in self.models or crop_name not in self.scalers:
#             raise ValueError(f"No model available for {crop_name}. Train or load a model first.")
        
#         model = self.models[crop_name]
#         scaler = self.scalers[crop_name]
        
#         # If no recent data provided, create synthetic example
#         if recent_data is None:
#             print("No recent data provided, using synthetic example.")
#             recent_data = np.random.normal(0.5, 0.1, self.sequence_length).reshape(-1, 1)
#             recent_data_scaled = recent_data  # already in 0-1 range
#         else:
#             # Scale the data
#             recent_data = np.array(recent_data).reshape(-1, 1)
#             recent_data_scaled = scaler.transform(recent_data)
        
#         # Ensure we have correct sequence length
#         if len(recent_data_scaled) < self.sequence_length:
#             raise ValueError(f"Recent data must have at least {self.sequence_length} points")
        
#         # Get the most recent sequence
#         current_sequence = recent_data_scaled[-self.sequence_length:].reshape(1, self.sequence_length, 1)
        
#         # Generate future dates
#         if isinstance(recent_data, pd.Series) and isinstance(recent_data.index, pd.DatetimeIndex):
#             # If we have a pandas Series with datetime index
#             last_date = recent_data.index[-1]
#         else:
#             # Default to current date
#             last_date = datetime.now()
        
#         # Generate future dates - considering monthly frequencies
#         future_dates = []
#         for i in range(1, months+1):
#             # Handle month incrementation correctly
#             future_month = last_date.month + i
#             future_year = last_date.year + (future_month - 1) // 12
#             future_month = ((future_month - 1) % 12) + 1  # Adjust month to be in 1-12 range
            
#             # Try to create a valid date (handle month length differences)
#             day = min(last_date.day, 28)  # Use 28 as a safe day value
#             try:
#                 future_date = datetime(future_year, future_month, day)
#                 future_dates.append(future_date)
#             except ValueError:
#                 # If we hit a date error, use the last day of the month
#                 if future_month == 12:
#                     next_month = 1
#                     next_year = future_year + 1
#                 else:
#                     next_month = future_month + 1
#                     next_year = future_year
                
#                 last_day = (datetime(next_year, next_month, 1) - timedelta(days=1)).day
#                 future_date = datetime(future_year, future_month, last_day)
#                 future_dates.append(future_date)
        
#         # Recursive prediction
#         predictions = []
#         prediction_sequence = current_sequence.copy()
        
#         for _ in range(months):
#             # Predict next value
#             next_pred = model.predict(prediction_sequence)
#             predictions.append(next_pred[0, 0])
            
#             # Update sequence for next prediction
#             prediction_sequence = np.roll(prediction_sequence, -1, axis=1)
#             prediction_sequence[0, -1, 0] = next_pred[0, 0]
        
#         # Inverse transform to get actual prices
#         predictions = np.array(predictions).reshape(-1, 1)
#         predictions = scaler.inverse_transform(predictions)
        
#         return predictions, future_dates
    
#     def visualize_forecast(self, crop_name, historical_data, predictions, future_dates):
#         """Create and save visualization of forecast."""
#         # Create results directory for this crop
#         crop_results_dir = os.path.join(self.results_dir, crop_name)
#         os.makedirs(crop_results_dir, exist_ok=True)
        
#         plt.figure(figsize=(12, 6))
        
#         # Plot historical data
#         # Ensure historical_data is properly formatted for plotting
#         if isinstance(historical_data, pd.Series):
#             hist_dates = historical_data.index
#             hist_values = historical_data.values
#         else:
#             # If not a Series, try to work with it as an array
#             hist_dates = range(len(historical_data))
#             hist_values = historical_data
            
#         plt.plot(hist_dates, hist_values, label='Historical Prices')
        
#         # Plot predictions
#         future_dates_pd = pd.to_datetime(future_dates)
#         plt.plot(future_dates_pd, predictions, 'r--', label='Forecasted Prices')
#         plt.fill_between(future_dates_pd, 
#                          predictions.flatten() * 0.9, 
#                          predictions.flatten() * 1.1, 
#                          color='red', alpha=0.2, label='Prediction Interval')
        
#         # Add labels and formatting
#         plt.title(f'{crop_name} - Monthly Price Forecast', fontsize=16)
#         plt.xlabel('Date', fontsize=12)
#         plt.ylabel('Price', fontsize=12)
#         plt.grid(True, alpha=0.3)
#         plt.legend()
        
#         # Format date axis
#         plt.gcf().autofmt_xdate()
        
#         # Save figure
#         plt.tight_layout()
#         plt.savefig(os.path.join(crop_results_dir, f'{crop_name}_forecast.png'))
#         plt.close()
        
#         # Save forecast data
#         forecast_df = pd.DataFrame({
#             'date': [d.strftime('%Y-%m-%d') for d in future_dates],  # ISO format for consistency
#             'predicted_price': predictions.flatten()
#         })
#         forecast_df.to_csv(os.path.join(crop_results_dir, f'{crop_name}_forecast.csv'), index=False)
        
#         return forecast_df
    
#     def process_all_crops(self, data_files):
#         """
#         Process multiple crop files and generate predictions.
        
#         Parameters:
#         -----------
#         data_files : list
#             List of file paths to crop price data
            
#         Returns:
#         --------
#         results : dict
#             Dictionary with prediction results for each crop
#         """
#         results = {}
#         errors = []
        
#         for file_path in data_files:
#             try:
#                 # Load data
#                 df, crop_name = self.load_data(file_path)
                
#                 # Train model
#                 self.train_model(crop_name, df)
                
#                 # Generate predictions
#                 historical_data = df['price']
#                 predictions, future_dates = self.predict_future(crop_name, months=12, recent_data=historical_data)
                
#                 # Visualize forecast
#                 forecast_df = self.visualize_forecast(crop_name, historical_data, predictions, future_dates)
                
#                 # Store results
#                 results[crop_name] = {
#                     'historical_data': historical_data,
#                     'predictions': predictions,
#                     'future_dates': future_dates,
#                     'forecast_df': forecast_df
#                 }
                
#                 print(f"✅ Successfully processed {crop_name}")
                
#             except Exception as e:
#                 print(f"❌ Error processing {os.path.basename(file_path)}: {e}")
#                 errors.append((file_path, str(e)))
        
#         # Report errors
#         if errors:
#             print("\n⚠️ The following errors occurred during processing:")
#             for file_path, error in errors:
#                 print(f"  - {os.path.basename(file_path)}: {error}")
        
#         return results

# # Example usage
# if __name__ == "__main__":
#     # Initialize predictor
#     predictor = CropPricePredictor()
    
#     # Example with sample data
#     # Create sample data if real data not available
#     sample_crops = ['maize', 'wheat', 'rice', 'soybean']
    
#     if not os.path.exists('data') or len(os.listdir('data')) == 0:
#         os.makedirs('data', exist_ok=True)
        
#         # Generate sample data
#         for crop in sample_crops:
#             # Create synthetic price data with seasonality and trend
#             np.random.seed(42 + hash(crop) % 100)  # Different seed for each crop
            
#             # Generate dates - 5 years of monthly data
#             dates = pd.date_range(start='2018-01-01', end='2023-12-31', freq='M')
#             n = len(dates)
            
#             # Base price different for each crop
#             base_price = np.random.uniform(100, 500)
            
#             # Generate prices with trend, seasonality and noise
#             trend = np.linspace(0, 0.5, n)  # Upward trend
#             seasonality = 0.2 * np.sin(np.linspace(0, 2*np.pi*5, n))  # Seasonal cycle
#             noise = np.random.normal(0, 0.05, n)  # Random noise
            
#             # Combine components
#             prices = base_price * (1 + trend + seasonality + noise)
            
#             # Create DataFrame - use consistent ISO format for dates
#             df = pd.DataFrame({
#                 'date': [d.strftime('%Y-%m-%d') for d in dates],
#                 'price': prices
#             })
            
#             # Save to CSV
#             df.to_csv(f'data/{crop}.csv', index=False)
#             print(f"Created sample data for {crop}")
    
#     # Get all CSV files in data directory
#     data_files = [os.path.join('data', f) for f in os.listdir('data') if f.endswith('.csv')]
    
#     if not data_files:
#         print("No CSV files found in the data directory.")
#     else:
#         # Process all crops
#         results = predictor.process_all_crops(data_files)
        
#         print("\n✅ Crop price prediction completed successfully!")
#         print(f"Results and forecasts saved to {predictor.results_dir}/")

# # To use with your own data:
# # 1. Place your CSV files in the 'data' directory
# # 2. Each file should be named after the crop (e.g., maize.csv)
# # 3. Each file should contain a date column and a price column
# # 4. Run this script





# To use with your own data:
# 1. Place your CSV files in the 'data' directory
# 2. Each file should be named after the crop (e.g., maize.csv)
# 3. Each file should contain a date column and a price column
# 4. Run this script

# # by flask api
# # app.py
# from flask import Flask, request, jsonify, send_file
# from predictor import CropPricePredictor
# from flask_cors import CORS
# import os

# app = Flask(__name__)
# CORS(app)

# @app.route("/predict", methods=["POST"])
# def predict():
#     data = request.json
#     crop_name = data.get("crop")

#     if not crop_name:
#         return jsonify({"error": "Crop name is required"}), 400

#     try:
#         predictor = CropPricePredictor(crop_name)
#         result = predictor.run()
#         return jsonify(result)
#     except Exception as e:
#         return jsonify({"error": str(e)}), 500

# @app.route("/forecast-image/<crop>")
# def forecast_image(crop):
#     file_path = f"results/{crop.lower()}_forecast.png"
#     if os.path.exists(file_path):
#         return send_file(file_path, mimetype='image/png')
#     return jsonify({"error": "Image not found"}), 404

# if __name__ == "__main__":
#     app.run(debug=True)
