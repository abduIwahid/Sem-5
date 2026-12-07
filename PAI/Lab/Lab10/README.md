# Lab 10 — Sentiment Analysis using Keras (Solved)

Programming for AI (AIC270) — Lab 10 from *AI270_PfAI_Lab manual sp22_v3.1*, fully solved and
executed end-to-end. All outputs inside the notebook are real results produced by running it.

## Contents

| File / folder | What it is |
|---|---|
| `Lab_10_Sentiment_Analysis_Keras.ipynb` | The solved lab — Activities 1–5 + Graded Lab Tasks 1–2, with outputs |
| `Lab_10_Sentiment_Analysis_Keras.py` | The same code as a plain Python script |
| `vocab.txt` | The vocabulary built in Activity 2 (words occurring ≥ 2 times in the training reviews) |
| `dataset/txt_sentoken/pos`, `dataset/txt_sentoken/neg` | review_polarity dataset — 1,000 + 1,000 movie reviews (the dataset named in the manual) |
| `dataset/imdb/train`, `dataset/imdb/test` | IMDb dataset subset for Lab Task 1 — 900 + 900 train, 100 + 100 test |
| `requirements.txt` | Python packages needed |

## Results (this run — real outputs from the executed notebook)

- Activity 4 (review_polarity CNN, 10 epochs): Test Accuracy **87.50%** (manual's printed 84.5% is one run's result)
- Activity 5 (HuggingFace pipeline, no training): POSITIVE 0.9998 / NEGATIVE 0.9997 on the two sample sentences
- Lab Task 1 (IMDb): Test Accuracy **80.50%**
- Lab Task 2 (one change at a time): filters 64 / kernel 5 → 50.00%; extra Dense(10) → 82.00%; optimizer rmsprop → **90.00%**; epochs 20 → 84.00%

## What is solved

- **Activity 1** — load and clean one review (punctuation, non-alphabetic tokens, stopwords removed)
- **Activity 2** — build the vocabulary of the training reviews and save `vocab.txt`
- **Activity 3** — tokenize + pad the train/test reviews, prepare labels
- **Activity 4** — CNN model (Embedding → Conv1D → MaxPooling1D → Flatten → Dense → sigmoid),
  trained 10 epochs and evaluated, plus prediction on two new sample reviews
- **Activity 5** — sentiment analysis with the HuggingFace Transformers pipeline (no training)
- **Lab Task 1** — the same model applied to a *different* dataset (IMDb movie reviews)
- **Lab Task 2** — filters/kernel changed, an extra dense layer added, optimizer changed
  (adam → rmsprop), epochs changed (10 → 20) — one change at a time, results reported for each

## Notes

- The printed manual's code contains typos (`import string library`,
  `for word in tokens in word.isalpha()`, Activity 2 saving the wrong list to `vocab.txt`, and
  old `keras.preprocessing` / `keras.layers.convolutional` import paths). The code here is the
  corrected version; every fix is marked with a `# FIX:` comment in the notebook.
- Test accuracy varies a little from run to run (the manual's printed 84.5% is one such run);
  a seed is set in Activity 4 so the numbers in this notebook reproduce.
- Activity 5 downloads a pre-trained model (~260 MB) the first time it runs.

## How to run

```bash
pip install -r requirements.txt
jupyter notebook Lab_10_Sentiment_Analysis_Keras.ipynb   # or open in Colab / VS Code
```

Keep the `dataset/` folder next to the notebook — the code reads `dataset/txt_sentoken/...`
and `dataset/imdb/...`, and writes `vocab.txt` in the same folder as the notebook.

## Datasets

- review_polarity v2.0 (Pang & Lee) — https://raw.githubusercontent.com/jbrownlee/Datasets/master/review_polarity.tar.gz
- IMDb Large Movie Review Dataset (Maas et al., 2011) — https://ai.stanford.edu/~amaas/data/sentiment/
  (subset included here: first 900 train + first 100 test reviews per class, by filename order)
