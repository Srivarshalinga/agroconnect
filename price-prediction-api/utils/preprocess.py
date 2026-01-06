# utils/preprocess.py
import pandas as pd
import numpy as np
from sklearn.preprocessing import MinMaxScaler

# You can easily tweak this to improve model input
SEQUENCE_LENGTH = 30

def load_dataset(file_path):
    df = pd.read_csv(file_path)
    return df

def preprocess_data(df):
    df = df.dropna()
    
    # Rename the price column for consistency
    if 'Modal Price (Rs./Quintal)' in df.columns:
        df.rename(columns={'Modal Price (Rs./Quintal)': 'price'}, inplace=True)
    
    df['price'] = df['price'].astype(float)
    return df

def prepare_input(df, sequence_length=12):
    data = df['price'].values
    last_sequence = data[-sequence_length:]
    last_price = float(last_sequence[-1])

    last_sequence = last_sequence.reshape(1, sequence_length, 1)
    return last_sequence, last_price

def load_and_preprocess_data(csv_path):
    df = pd.read_csv(csv_path)
    prices = df['Modal Price (Rs./Quintal)'].values.reshape(-1, 1)

    scaler = MinMaxScaler()
    scaled_prices = scaler.fit_transform(prices)

    X, y = [], []
    for i in range(len(scaled_prices) - SEQUENCE_LENGTH):
        X.append(scaled_prices[i:i+SEQUENCE_LENGTH])
        y.append(scaled_prices[i+SEQUENCE_LENGTH])

    X, y = np.array(X), np.array(y)
    return X, y, scaler
