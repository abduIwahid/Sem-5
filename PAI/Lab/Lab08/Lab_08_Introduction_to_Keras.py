# Lab 08 - Introduction to Keras (solved)
# Run from the folder that contains the dataset/ folder:  python Lab_08_Introduction_to_Keras.py

import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
import warnings
warnings.filterwarnings('ignore')
print('setup ok')

# first neural network with keras tutorial
from numpy import loadtxt
from keras.models import Sequential
from keras.layers import Dense

# load the dataset
dataset = loadtxt('dataset/pima-indians-diabetes.csv', delimiter=',')
# split into input (X) and output (y) variables
X = dataset[:, 0:8]
y = dataset[:, 8]

print('Dataset shape:', dataset.shape)
print('Input variables X shape:', X.shape)
print('Output variable y shape:', y.shape)
print('First row of X:', X[0])
print('First value of y:', y[0])
print('Class balance in y -> 0 (no diabetes): %d, 1 (diabetes): %d'
      % (int((y == 0).sum()), int((y == 1).sum())))

import keras
keras.utils.set_random_seed(42)

# define the keras model
model = Sequential()
model.add(Dense(12, input_dim=8, activation='relu'))
model.add(Dense(8, activation='relu'))
model.add(Dense(1, activation='sigmoid'))

# compile the keras model
model.compile(loss='binary_crossentropy', optimizer='adam', metrics=['accuracy'])

print(model.summary())

# fit the keras model on the dataset
model.fit(X, y, epochs=150, batch_size=10, verbose=2)

# evaluate the keras model
_, accuracy = model.evaluate(X, y, verbose=0)
print('Accuracy: %.2f' % (accuracy * 100))

# make class predictions with the model
predictions = (model.predict(X, verbose=0) > 0.5).astype(int)

# summarize the first 5 cases
for i in range(5):
    print('%s => %d (expected %d)' % (X[i].tolist(), predictions[i][0], y[i]))

correct = int((predictions.flatten() == y).sum())
print('Correct predictions: %d of %d' % (correct, len(y)))

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

data = pd.read_csv('dataset/breast_cancer_wisconsin.csv')
print('Dataset shape:', data.shape)

feature_cols = [c for c in data.columns if c not in ('id', 'diagnosis')]
X_cancer = data[feature_cols].values
y_cancer = (data['diagnosis'] == 'M').astype(int).values
print('Features:', X_cancer.shape, '| malignant (1): %d, benign (0): %d'
      % (int((y_cancer == 1).sum()), int((y_cancer == 0).sum())))

# split into train and test sets
X_train, X_test, y_train, y_test = train_test_split(
    X_cancer, y_cancer, test_size=0.2, random_state=42, stratify=y_cancer)
print('Train:', X_train.shape, ' Test:', X_test.shape)

# scale the features
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)
print('Features scaled with StandardScaler')

# define the keras model
cancer_model = Sequential()
cancer_model.add(Dense(16, input_dim=30, activation='relu'))
cancer_model.add(Dense(8, activation='relu'))
cancer_model.add(Dense(1, activation='sigmoid'))

# compile the keras model
cancer_model.compile(loss='binary_crossentropy', optimizer='adam', metrics=['accuracy'])
print(cancer_model.summary())

# fit the keras model on the dataset
cancer_model.fit(X_train, y_train, epochs=100, batch_size=10, verbose=0)

# evaluate the keras model
_, cancer_accuracy = cancer_model.evaluate(X_test, y_test, verbose=0)
print('Test Accuracy: %.2f' % (cancer_accuracy * 100))

# make class predictions with the model
cancer_predictions = (cancer_model.predict(X_test, verbose=0) > 0.5).astype(int)
for i in range(5):
    print('Case %d => predicted %d (%s), expected %d (%s)' % (
        i + 1,
        cancer_predictions[i][0], 'malignant' if cancer_predictions[i][0] == 1 else 'benign',
        y_test[i], 'malignant' if y_test[i] == 1 else 'benign'))
correct_c = int((cancer_predictions.flatten() == y_test).sum())
print('Correct predictions on the test set: %d of %d' % (correct_c, len(y_test)))
