# PAI Assignment 3 — Industrial Machine Failure Detection (EDA)

Programming for AI (AIC270), CLO-2. Exploratory data analysis of the
[AI4I 2020 Predictive Maintenance Dataset](https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset)
(UCI Machine Learning Repository) and an evidence-based AI algorithm recommendation.

## Files

| File | What it is |
|---|---|
| `assignment_3_eda.ipynb` | Executed notebook: all five tasks with outputs and plots |
| `ai4i2020.csv` | Dataset (10,000 records) as downloaded from UCI |
| `requirements.txt` | Python packages needed |

## Run

```
pip install -r requirements.txt
jupyter notebook assignment_3_eda.ipynb
```

Run all cells top to bottom; the CSV must stay in the same folder as the notebook.

## Summary of findings

- 10,000 records, no missing values or duplicates; only 339 failures (3.39%), so the
  classes are strongly imbalanced.
- Abnormal behaviour concentrates in the mechanical sensors: 89.86% of torque IQR
  outliers are machine failures; rotational-speed outliers fail at 8.37%.
- Air and process temperature correlate at 0.88; the temperature *difference* is more
  informative than either raw value.
- Relevant features: torque, tool wear, temperature difference, derived power
  (torque × rotational speed), product type.
- Recommended algorithm: **Isolation Forest** (unsupervised anomaly detection),
  because failures are rare, slightly noisy, and sit in the extremes of normal operation.
