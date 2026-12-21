# PAI Lab Terminal — Traffic Analysis

Programming for AI (AIC270), Lab Terminal Question 1 (30 marks).
OpenCV + NumPy + Pandas + Matplotlib only. No YOLO / pre-trained models.

## How to run

1. Put the two given files in this folder, beside `main.py`:
   - `traffic_video.mp4`
   - `frame_detection_statistics.csv`
2. Install libraries (once):
   ```
   pip install opencv-python numpy pandas matplotlib
   ```
3. Run:
   ```
   python main.py
   ```
4. Press any key to close each image window that opens.

## What the program does

| Task | Library | Output |
|---|---|---|
| 1. Video: open check, width/height/FPS/frames/duration, frame at ~5s, grayscale, resize 640×480, Gaussian blur 5×5 | OpenCV | `results/extracted_frame.jpg`, `results/grayscale_resized.jpg`, `results/gaussian_blurred.jpg` |
| 2. Totals per record, average per category, max/min, highest-average category | NumPy | Printed in terminal |
| 3. Load CSV, head, shape, dtypes, describe, `Total_Vehicles` column, export | Pandas | `results/traffic_analysis.csv` |
| 4. Bar chart (totals per category, values on bars) + line graph (total across observations, markers, legend, grid) | Matplotlib | `results/bar_chart_vehicle_categories.png`, `results/line_graph_traffic_volume.png` |
| 5. Interpretation: highest category, grand total, busiest/quietest observation, trend, use for traffic management | — | Printed in terminal |

Vehicle-count columns are detected automatically: every numeric column except
frame number, timestamp, ID/index and any ready-made total column. So the
program works whatever the exact category names are (cars, trucks, buses,
motorcycles, ...).

See `VIVA.md` for the explanation of every part.

## Verified results (given video + CSV)
960x540, 30 FPS, 252 frames, 8.40s; CSV 252 rows. Car dominates
(avg 20.08/frame, total 5061 of 5521). Busiest frame 22 (30 vehicles),
quietest frame 200 (15). Traffic decreases over the video.
Full detail in `RESULTS.md`, terminal output in `results/output.txt`.
