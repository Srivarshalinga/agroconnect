# train_model.py
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from utils.preprocess import load_and_preprocess_data
from model.cnn_lstm_model import build_cnn_lstm_model
from keras.callbacks import EarlyStopping

import joblib

# Path to your crop CSV
csv_path = 'datasets/maize.csv'  # Replace with your actual CSV path

# Load and preprocess data
X, y, scaler = load_and_preprocess_data(csv_path)

# Build model
model = build_cnn_lstm_model((X.shape[1], 1))

# Optional: Early stopping for better training
early_stop = EarlyStopping(monitor='loss', patience=10)

# Train model
model.fit(X, y, epochs=100, batch_size=32, callbacks=[early_stop])

# Create model directory if it doesn't exist
os.makedirs('model', exist_ok=True)

# ✅ Save the trained model and scaler
model.save('model/saved_model.h5')
joblib.dump(scaler, 'model/scaler.save')

print("✅ Model and scaler saved successfully.")
