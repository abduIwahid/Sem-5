"""
PAI Assignment 3 - Medical Image Classification using Keras
CNN for Tuberculosis (TB) detection from chest X-ray images.

Dataset : Tuberculosis (TB) Chest X-ray Database (Kaggle, by Tawsifur Rahman et al.)
          Mirror used: github.com/guillecanovas/TuberculosisXRayDetection
          (contains data/Normal and data/Tuberculosis plus the original
           metadata .xlsx files of the Kaggle release)
Classes : 0 = Normal, 1 = Tuberculosis
"""
import json
import os
import random

import numpy as np
from PIL import Image

import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

# ----------------------------------------------------------------------
# 0. Reproducibility and paths
# ----------------------------------------------------------------------
SEED = 42
random.seed(SEED)
np.random.seed(SEED)
tf.keras.utils.set_random_seed(SEED)

BASE = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE, "dataset_repo", "data")
IMG_SIZE = 128
BATCH_SIZE = 32
EPOCHS = 15

CLASS_DIRS = {"Normal": 0, "Tuberculosis": 1}

# ----------------------------------------------------------------------
# 1. Load the dataset
# ----------------------------------------------------------------------
print("=" * 70)
print("STEP 1: Loading dataset from", DATA_DIR)
filepaths, labels = [], []
for class_name, label in CLASS_DIRS.items():
    folder = os.path.join(DATA_DIR, class_name)
    files = sorted(f for f in os.listdir(folder)
                   if f.lower().endswith((".png", ".jpg", ".jpeg")))
    print(f"  {class_name:13s}: {len(files)} images")
    for f in files:
        filepaths.append(os.path.join(folder, f))
        labels.append(label)
print(f"  TOTAL         : {len(filepaths)} images")

images = np.zeros((len(filepaths), IMG_SIZE, IMG_SIZE), dtype=np.uint8)
kept = []
skipped = 0
for i, path in enumerate(filepaths):
    try:
        img = Image.open(path).convert("L").resize((IMG_SIZE, IMG_SIZE))
        images[i] = np.asarray(img)
        kept.append(i)
    except Exception:
        skipped += 1
images = images[kept]
labels = np.array([labels[i] for i in kept], dtype=np.int32)
print(f"  Loaded {len(labels)} images ({skipped} skipped as unreadable)")
print(f"  Normal = {int(np.sum(labels == 0))}, Tuberculosis = {int(np.sum(labels == 1))}")

# ----------------------------------------------------------------------
# 2. Stratified train / validation / test split (70 / 15 / 15)
# ----------------------------------------------------------------------
print("=" * 70)
print("STEP 2: Stratified split (70% train, 15% validation, 15% test)")
X_temp, X_test, y_temp, y_test = train_test_split(
    images, labels, test_size=0.15, stratify=labels, random_state=SEED)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.15 / 0.85, stratify=y_temp, random_state=SEED)

for name, yy in [("Train", y_train), ("Validation", y_val), ("Test", y_test)]:
    print(f"  {name:10s}: {len(yy):5d} images "
          f"(Normal={int(np.sum(yy == 0))}, Tuberculosis={int(np.sum(yy == 1))})")

# Normalise pixel values to [0, 1] and add the channel dimension
X_train = (X_train.astype("float32") / 255.0)[..., np.newaxis]
X_val = (X_val.astype("float32") / 255.0)[..., np.newaxis]
X_test = (X_test.astype("float32") / 255.0)[..., np.newaxis]

# Class weights to handle the imbalance (Normal >> Tuberculosis)
n_train = len(y_train)
class_weight = {c: n_train / (2.0 * np.sum(y_train == c)) for c in (0, 1)}
print(f"  Class weights: Normal={class_weight[0]:.3f}, "
      f"Tuberculosis={class_weight[1]:.3f}")

train_ds = (tf.data.Dataset.from_tensor_slices((X_train, y_train))
            .shuffle(len(y_train), seed=SEED)
            .batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE))
val_ds = (tf.data.Dataset.from_tensor_slices((X_val, y_val))
          .batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE))
test_ds = (tf.data.Dataset.from_tensor_slices((X_test, y_test))
           .batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE))

# ----------------------------------------------------------------------
# 3. Build the CNN model
#    Augmentation layers are part of the model; Keras activates them
#    only during training, and they are applied to the training data.
# ----------------------------------------------------------------------
print("=" * 70)
print("STEP 3: Building the CNN model")
model = keras.Sequential([
    layers.Input(shape=(IMG_SIZE, IMG_SIZE, 1)),
    # --- data augmentation (training only) ---
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.08),
    layers.RandomZoom(0.10),
    layers.RandomTranslation(0.08, 0.08),
    # --- convolutional blocks ---
    layers.Conv2D(32, (3, 3), padding="same", activation="relu"),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), padding="same", activation="relu"),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(128, (3, 3), padding="same", activation="relu"),
    layers.MaxPooling2D((2, 2)),
    # --- classifier head ---
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.5),
    layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer=keras.optimizers.Adam(learning_rate=1e-3),
              loss="binary_crossentropy",
              metrics=["accuracy"])
summary_lines = []
model.summary(print_fn=summary_lines.append)
summary_text = "\n".join(summary_lines)
print(summary_text)
with open(os.path.join(BASE, "model_summary.txt"), "w") as f:
    f.write(summary_text + "\n")

# ----------------------------------------------------------------------
# 4. Train the model
# ----------------------------------------------------------------------
print("=" * 70)
print(f"STEP 4: Training for up to {EPOCHS} epochs")
early_stop = keras.callbacks.EarlyStopping(
    monitor="val_loss", patience=5, restore_best_weights=True, verbose=1)
history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS,
                    class_weight=class_weight, callbacks=[early_stop])
epochs_run = len(history.history["loss"])
print(f"Training finished after {epochs_run} epochs")

# ----------------------------------------------------------------------
# 5. Evaluate on the test set
# ----------------------------------------------------------------------
print("=" * 70)
print("STEP 5: Evaluating on the test set")
test_loss, test_acc = model.evaluate(test_ds, verbose=0)
print(f"  Test loss     : {test_loss:.4f}")
print(f"  Test accuracy : {test_acc * 100:.2f}%")

y_prob = model.predict(test_ds).ravel()
y_pred = (y_prob >= 0.5).astype(int)
report = classification_report(y_test, y_pred,
                               target_names=["Normal", "Tuberculosis"],
                               digits=4)
cm = confusion_matrix(y_test, y_pred)
print("\nClassification report:\n", report)
print("Confusion matrix:\n", cm)
with open(os.path.join(BASE, "classification_report.txt"), "w") as f:
    f.write(f"Test loss: {test_loss:.4f}\nTest accuracy: {test_acc * 100:.2f}%\n\n")
    f.write(report)
    f.write(f"\nConfusion matrix (rows = actual, cols = predicted):\n{cm}\n")

metrics = {
    "dataset_total": int(len(labels)),
    "normal": int(np.sum(labels == 0)),
    "tuberculosis": int(np.sum(labels == 1)),
    "train": int(len(y_train)), "val": int(len(y_val)), "test": int(len(y_test)),
    "epochs_run": int(epochs_run), "epochs_max": EPOCHS,
    "test_loss": float(test_loss), "test_accuracy": float(test_acc),
    "confusion_matrix": cm.tolist(),
    "class_weight": {str(k): float(v) for k, v in class_weight.items()},
    "history": {k: [float(x) for x in v] for k, v in history.history.items()},
}
with open(os.path.join(BASE, "metrics.json"), "w") as f:
    json.dump(metrics, f, indent=2)

# ----------------------------------------------------------------------
# 6. Figures: training curves, confusion matrix, sample predictions
# ----------------------------------------------------------------------
print("=" * 70)
print("STEP 6: Saving figures")
h = history.history
fig, axes = plt.subplots(1, 2, figsize=(11, 4))
axes[0].plot(h["accuracy"], label="Training")
axes[0].plot(h["val_accuracy"], label="Validation")
axes[0].set_title("Model Accuracy")
axes[0].set_xlabel("Epoch"); axes[0].set_ylabel("Accuracy"); axes[0].legend()
axes[1].plot(h["loss"], label="Training")
axes[1].plot(h["val_loss"], label="Validation")
axes[1].set_title("Model Loss")
axes[1].set_xlabel("Epoch"); axes[1].set_ylabel("Loss"); axes[1].legend()
plt.tight_layout()
plt.savefig(os.path.join(BASE, "training_curves.png"), dpi=150)
plt.close()

fig, ax = plt.subplots(figsize=(5, 4.2))
ax.imshow(cm, cmap="Blues")
ax.set_xticks([0, 1], ["Normal", "Tuberculosis"])
ax.set_yticks([0, 1], ["Normal", "Tuberculosis"])
ax.set_xlabel("Predicted label"); ax.set_ylabel("True label")
ax.set_title("Confusion Matrix (Test Set)")
thresh = cm.max() / 2.0
for i in range(2):
    for j in range(2):
        ax.text(j, i, str(cm[i, j]), ha="center", va="center",
                color="white" if cm[i, j] > thresh else "black", fontsize=13)
plt.tight_layout()
plt.savefig(os.path.join(BASE, "confusion_matrix.png"), dpi=150)
plt.close()

# Sample predictions: 6 Normal + 6 Tuberculosis test images
rng = np.random.default_rng(SEED)
idx_norm = rng.choice(np.where(y_test == 0)[0], 6, replace=False)
idx_tb = rng.choice(np.where(y_test == 1)[0], 6, replace=False)
sample_idx = np.concatenate([idx_norm, idx_tb])
names = ["Normal", "Tuberculosis"]
fig, axes = plt.subplots(3, 4, figsize=(10, 8))
for ax, i in zip(axes.ravel(), sample_idx):
    ax.imshow(X_test[i].squeeze(), cmap="gray")
    ok = y_pred[i] == y_test[i]
    ax.set_title(f"True: {names[y_test[i]]}\nPred: {names[y_pred[i]]} "
                 f"({y_prob[i]:.2f})", color="green" if ok else "red",
                 fontsize=9)
    ax.axis("off")
plt.tight_layout()
plt.savefig(os.path.join(BASE, "sample_predictions.png"), dpi=150)
plt.close()

model.save(os.path.join(BASE, "tb_cnn_model.keras"))
print("Saved: model_summary.txt, classification_report.txt, metrics.json,")
print("       training_curves.png, confusion_matrix.png,")
print("       sample_predictions.png, tb_cnn_model.keras")
print("DONE")
