# Lab 09: Medical Image Classification using Keras
# CNN for Detection of Pneumonia in Chest X-Rays

# Activity 1: Importing Libraries and Setting Environment

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import tensorflow as tf

np.random.seed(42)
tf.random.set_seed(42)

train_path = 'dataset/pneumonia/train'
test_path = 'dataset/pneumonia/test'
valid_path = 'dataset/pneumonia/val'

batch_size = 32
img_height = 150
img_width = 150

from tensorflow.keras.preprocessing.image import ImageDataGenerator

image_gen = ImageDataGenerator(
    rescale=1./255,
    shear_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True)

test_data_gen = ImageDataGenerator(rescale=1./255)

train = image_gen.flow_from_directory(
    train_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    class_mode='binary',
    batch_size=batch_size)

test = test_data_gen.flow_from_directory(
    test_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    shuffle=False,
    class_mode='binary',
    batch_size=batch_size)

valid = test_data_gen.flow_from_directory(
    valid_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    class_mode='binary',
    batch_size=batch_size)

dic = {0: 'NORMAL', 1: 'PNEUMONIA'}
plt.figure(figsize=(12, 12))
for i in range(10):
    X_batch, Y_batch = next(train)
    plt.subplot(2, 5, i + 1)
    plt.imshow(np.squeeze(X_batch[0]), cmap='gray', interpolation='nearest')
    plt.title(dic.get(Y_batch[0]))
    plt.axis('off')
plt.tight_layout()
plt.show()

# Activity 2: Defining Model

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Conv2D, Flatten, MaxPooling2D
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau

cnn = Sequential()

cnn.add(Conv2D(32, (3, 3), activation='relu', input_shape=(img_width, img_height, 1)))
cnn.add(MaxPooling2D(pool_size=(2, 2)))

cnn.add(Conv2D(32, (3, 3), activation='relu'))
cnn.add(MaxPooling2D(pool_size=(2, 2)))

cnn.add(Conv2D(32, (3, 3), activation='relu'))
cnn.add(MaxPooling2D(pool_size=(2, 2)))

cnn.add(Conv2D(64, (3, 3), activation='relu'))
cnn.add(MaxPooling2D(pool_size=(2, 2)))

cnn.add(Conv2D(64, (3, 3), activation='relu'))
cnn.add(MaxPooling2D(pool_size=(2, 2)))

cnn.add(Flatten())

cnn.add(Dense(activation='relu', units=128))
cnn.add(Dense(activation='relu', units=64))
cnn.add(Dense(activation='sigmoid', units=1))

cnn.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

cnn.summary()

# Activity 3: Training and Evaluating Model

early = EarlyStopping(monitor='val_loss', mode='min', patience=3)
learning_rate_reduction = ReduceLROnPlateau(monitor='val_loss', patience=2,
                                            verbose=1, factor=0.3, min_lr=0.000001)
callbacks_list = [early, learning_rate_reduction]

from sklearn.utils.class_weight import compute_class_weight

weights = compute_class_weight('balanced', classes=np.unique(train.classes), y=train.classes)
cw = dict(zip(np.unique(train.classes), weights))
print(cw)

history = cnn.fit(train, epochs=25, validation_data=valid,
                  class_weight=cw, callbacks=callbacks_list)

pd.DataFrame(history.history).plot(figsize=(10, 6))
plt.show()

test_accu = cnn.evaluate(test)
print('The testing accuracy is :', test_accu[1] * 100, '%')

preds = cnn.predict(test, verbose=1)

predictions = preds.copy()
predictions[predictions <= 0.5] = 0
predictions[predictions > 0.5] = 1

# Field Test: Prediction on a Single X-Ray

from tensorflow.keras.preprocessing.image import load_img, img_to_array

img = load_img('dataset/pneumonia/test/Opacity/opacity_005.jpg',
               target_size=(img_height, img_width), color_mode='grayscale')
img_array = img_to_array(img) / 255.0
img_array = np.expand_dims(img_array, axis=0)

result = cnn.predict(img_array, verbose=0)
if result[0][0] >= 0.5:
    print('{:.2%} probability of being Pneumonia case'.format(result[0][0]))
else:
    print('{:.2%} probability of being Normal case'.format(1 - result[0][0]))

# Activity 4: Visualizing Images

test.reset()
x = np.concatenate([next(test)[0] for i in range(test.__len__())])
test.reset()
y = np.concatenate([next(test)[1] for i in range(test.__len__())])
print(x.shape)
print(y.shape)

dic = {0: 'NORMAL', 1: 'PNEUMONIA'}
plt.figure(figsize=(20, 20))
for i in range(100, 109):
    plt.subplot(3, 3, (i - 100) + 1)
    if preds[i, 0] >= 0.5:
        out = ('{:.2%} probability of being Pneumonia case'.format(preds[i][0]))
    else:
        out = ('{:.2%} probability of being Normal case'.format(1 - preds[i][0]))
    plt.title(out + "\n Actual case : " + dic.get(y[i]))
    plt.imshow(np.squeeze(x[i]), cmap='gray')
    plt.axis('off')
plt.show()

# Lab Task 1: CNN on Tuberculosis (TB) Chest X-ray Database

tb_train_path = 'dataset/tb/train'
tb_test_path = 'dataset/tb/test'
tb_valid_path = 'dataset/tb/val'

tb_image_gen = ImageDataGenerator(
    rescale=1./255,
    shear_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True)
tb_test_gen = ImageDataGenerator(rescale=1./255)

tb_train = tb_image_gen.flow_from_directory(
    tb_train_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    class_mode='binary',
    batch_size=batch_size)

tb_test = tb_test_gen.flow_from_directory(
    tb_test_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    shuffle=False,
    class_mode='binary',
    batch_size=batch_size)

tb_valid = tb_test_gen.flow_from_directory(
    tb_valid_path,
    target_size=(img_height, img_width),
    color_mode='grayscale',
    class_mode='binary',
    batch_size=batch_size)

tb_cnn = Sequential()

tb_cnn.add(Conv2D(32, (3, 3), activation='relu', input_shape=(img_width, img_height, 1)))
tb_cnn.add(MaxPooling2D(pool_size=(2, 2)))

tb_cnn.add(Conv2D(32, (3, 3), activation='relu'))
tb_cnn.add(MaxPooling2D(pool_size=(2, 2)))

tb_cnn.add(Conv2D(32, (3, 3), activation='relu'))
tb_cnn.add(MaxPooling2D(pool_size=(2, 2)))

tb_cnn.add(Conv2D(64, (3, 3), activation='relu'))
tb_cnn.add(MaxPooling2D(pool_size=(2, 2)))

tb_cnn.add(Conv2D(64, (3, 3), activation='relu'))
tb_cnn.add(MaxPooling2D(pool_size=(2, 2)))

tb_cnn.add(Flatten())

tb_cnn.add(Dense(activation='relu', units=128))
tb_cnn.add(Dense(activation='relu', units=64))
tb_cnn.add(Dense(activation='sigmoid', units=1))

tb_cnn.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
tb_cnn.summary()

tb_early = EarlyStopping(monitor='val_loss', mode='min', patience=3)
tb_lr = ReduceLROnPlateau(monitor='val_loss', patience=2,
                          verbose=1, factor=0.3, min_lr=0.000001)
tb_callbacks = [tb_early, tb_lr]

tb_weights = compute_class_weight('balanced', classes=np.unique(tb_train.classes), y=tb_train.classes)
tb_cw = dict(zip(np.unique(tb_train.classes), tb_weights))
print(tb_cw)

tb_history = tb_cnn.fit(tb_train, epochs=25, validation_data=tb_valid,
                        class_weight=tb_cw, callbacks=tb_callbacks)

pd.DataFrame(tb_history.history).plot(figsize=(10, 6))
plt.show()

tb_test_accu = tb_cnn.evaluate(tb_test)
print('The testing accuracy is :', tb_test_accu[1] * 100, '%')
