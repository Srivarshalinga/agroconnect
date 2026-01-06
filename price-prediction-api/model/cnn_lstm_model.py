# models/cnn-lstm-model.py
# import numpy as np
# from keras.models import Sequential
# from keras.layers import Conv1D, MaxPooling1D, LSTM, Dense
# from keras.optimizers import Adam

# def build_cnn_lstm_model(input_shape):
#     model = Sequential()
#     model.add(Conv1D(filters=64, kernel_size=2, activation='relu', input_shape=input_shape))
#     model.add(MaxPooling1D(pool_size=2))
#     model.add(LSTM(50, activation='relu'))
#     model.add(Dense(1))
#     model.compile(optimizer=Adam(learning_rate=0.001), loss='mse')
#     return model


from keras.models import Sequential
from keras.layers import Conv1D, MaxPooling1D, LSTM, Dropout, Dense
from keras.optimizers import Adam

def build_cnn_lstm_model(input_shape):
    model = Sequential()
    model.add(Conv1D(filters=64, kernel_size=2, activation='relu', input_shape=input_shape))
    model.add(MaxPooling1D(pool_size=2))
    model.add(LSTM(100, return_sequences=True))
    model.add(Dropout(0.2))
    model.add(LSTM(50))
    model.add(Dropout(0.2))
    model.add(Dense(1))
    model.compile(optimizer=Adam(learning_rate=0.001), loss='mean_squared_error')
    return model
