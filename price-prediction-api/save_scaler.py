import pandas as pd
import numpy as np
import joblib
from sklearn.preprocessing import MinMaxScaler
import os

# Replace this with the crop you trained the model on
crop_name = "maize"  # example
csv_path = f"datasets/{crop_name.lower()}.csv"

# Load dataset
df = pd.read_csv(csv_path)

# Extract price column and scale it
prices = df['Modal Price (Rs./Quintal)'].values.reshape(-1, 1)
scaler = MinMaxScaler()
scaler.fit(prices)

# Ensure 'model' folder exists
os.makedirs("model", exist_ok=True)

# Save the scaler
joblib.dump(scaler, "model/scaler.gz")

print("Scaler saved successfully at model/scaler.gz ✅")
