# Lab 09 — Medical Image Classification using Keras

CNN for detection of pneumonia in chest X-rays, plus a graded task on the
Tuberculosis (TB) Chest X-ray Database. Solved from the AI270 (Programming for
AI) Lab Manual, Lab 09 (pp. 126–144).

## Contents

- `Lab_09_Medical_Image_Classification_Keras.ipynb` — executed notebook (22 code cells, 0 errors)
- `Lab_09_Medical_Image_Classification_Keras.py` — same code as a Python script
- `dataset/pneumonia/` — pneumonia subset (train / val / test → Normal, Opacity)
- `dataset/tb/` — TB subset (train / val / test → Normal, Tuberculosis)

## What was solved

| Part | Content | Result |
|---|---|---|
| Activity 1 | Imports, parameters, `ImageDataGenerator` (rescale, shear 0.2, zoom 0.2, horizontal flip), `flow_from_directory` loaders, sample-image grid | 500 train / 120 val / 240 test images loaded |
| Activity 2 | CNN definition — 5 × (Conv2D + MaxPooling2D), Flatten, Dense 128 → 64 → 1 (sigmoid), Adam + binary crossentropy | 1,467,137 params at the manual's 500×500 size; same layer stack used at 150×150 |
| Activity 3 | Class weights, EarlyStopping + ReduceLROnPlateau, `fit` (25-epoch cap), history plot, test evaluation, predictions thresholded at 0.5 | **Test accuracy 86.67%** (early stopping at epoch 13) |
| Field Test | Single X-ray prediction (manual's walkthrough task) | `opacity_005.jpg` → **99.48% probability of being Pneumonia case** |
| Activity 4 | Prediction grid on test images with per-image probabilities vs actual labels | 3×3 grid rendered |
| Lab Task 1 | Same CNN built and trained on the Tuberculosis (TB) Chest X-ray Database | **Test accuracy 68.18%** (early stopping at epoch 13) |

Total notebook execution time: **≈ 1 minute 32 seconds** end-to-end.
Retraining gives slightly different numbers (CPU training is not perfectly
deterministic): pneumonia ≈ 86–91%, TB ≈ 68–75% across runs. The manual
reports ≈ 91% for the pneumonia model on the full dataset.

## Dataset reduction (subset used, and why)

The full datasets are large and the manual's 500×500 image size is heavy, so —
as the manual itself suggests ("a lower dimension size with greater batch size
is one of the options to try", p. 129) — a balanced subset and a smaller input
size were used so the notebook runs quickly anywhere:

| Dataset | Full size | Subset used |
|---|---|---|
| Pneumonia (Kaggle `pcbreviglieri/pneumonia-xray-images`, Breviglieri's revision of Mooney's Chest X-Ray set) | 5,856 images (train 4,192 / val 1,040 / test 624) | **860 images** — train 500 (250/class), val 120 (60/class), test 240 (120/class) |
| TB (NLM Montgomery + Shenzhen sets — the source collections of the Kaggle TB Chest X-ray Database) | 800 images (406 Normal / 394 TB) | **276 images** — 138/class (all 138 TB images that could be retrieved + 138 Normal), train 192 / val 40 / test 44 |

Other speed choices: image size 150×150 instead of 500×500, batch size 32
instead of 16, stored subset images capped at 512 px. Model architecture,
augmentation, callbacks, class-weight step and the 25-epoch cap are exactly as
in the manual; EarlyStopping ended both trainings at epoch 13.

## Sources and notes

- No Kaggle API token was available in this environment, so the pneumonia
  subset was taken from the Hugging Face mirror `hf-vision/chest-xray-pneumonia`
  of the same Chest X-Ray dataset, and the TB sets from the Hugging Face mirror
  `Famatsu123/montgomery-shenzhen-tuberculosis-cxr` of the NLM collections.
- The Shenzhen (ChinaSet) archive download was truncated in this environment;
  406 of its 662 images (all 326 Normal, 80 TB) were recovered intact from the
  partial archive and combined with the complete Montgomery set (138 images).
  The remaining Shenzhen TB images could not be retrieved here, which is why
  the TB subset is capped at 138 images per class.
- Small library-version adaptations, same logic as the manual: keyword form of
  `compute_class_weight` (scikit-learn 1.9), `next(iterator)` instead of
  `iterator.next()` (Keras 3), and `cnn.summary()` in place of `plot_model`,
  which needs the graphviz system binary (not available in this environment).

## Requirements

Python 3.12, tensorflow 2.21, scikit-learn, pandas, matplotlib, pillow.
Run from this folder so the relative `dataset/...` paths resolve:

```
jupyter nbconvert --to notebook --execute Lab_09_Medical_Image_Classification_Keras.ipynb
# or
python Lab_09_Medical_Image_Classification_Keras.py
```
