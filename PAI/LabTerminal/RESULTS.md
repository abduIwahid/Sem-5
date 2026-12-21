# Lab Terminal Results — Verified Run on the Given Files

Programming for AI (AIC270), Question 1 (30 marks).
Program: `main.py` — OpenCV, NumPy, Pandas, Matplotlib only.

## Task 1 — Video (OpenCV)
- Video opened successfully
- Width: 960 pixels
- Height: 540 pixels
- FPS: 30.00
- Total frames: 252
- Duration: 8.40 seconds (252 ÷ 30)
- Frame extracted at approximately 5 seconds: frame 150 (30 × 5)
- Grayscale conversion, resize to 640×480, Gaussian blur 5×5 applied
- Saved: `results/extracted_frame.jpg`, `results/grayscale_resized.jpg`,
  `results/gaussian_blurred.jpg`

## Task 2 — Numerical Analysis (NumPy)
- Vehicle columns: Car, Motorcycle, Bus, Truck (frame column excluded)
- Array shape: (252, 4)
- Average per category: Car 20.08, Bus 0.75, Truck 0.67, Motorcycle 0.40
- Maximum single count: 26 (Car)
- Minimum single count: 0
- Highest-average category: **Car**

## Task 3 — Data Analysis (Pandas)
- Rows: 252, Columns: 5 (frame, Car, Motorcycle, Bus, Truck)
- One CSV row per video frame (252 frames = 252 rows)
- `Total_Vehicles` column added; exported to `results/traffic_analysis.csv`

| Category | Total (all frames) | Average/frame | Min | Max |
|---|---|---|---|---|
| Car | 5061 | 20.08 | 14 | 26 |
| Motorcycle | 101 | 0.40 | 0 | 2 |
| Bus | 190 | 0.75 | 0 | 2 |
| Truck | 169 | 0.67 | 0 | 3 |
| **Total** | **5521** | **21.91** | **15/frame** | **30/frame** |

## Task 4 — Visualization (Matplotlib)
- Bar chart of totals per category with values above bars, title, axis
  labels and grid: `results/bar_chart_vehicle_categories.png`
- Line graph of Total_Vehicles across frames with markers, legend and
  grid: `results/line_graph_traffic_volume.png`

## Task 5 — Interpretation
1. Highest-average category: **Car** (20.08 per frame).
2. Total vehicles represented: **5521** — sum of per-frame counts; the same
   vehicle is counted in every frame it appears in, so this is not 5521
   different vehicles.
3. Highest traffic: **frame 22, 30 vehicles**.
4. Lowest traffic: **frame 200, 15 vehicles**.
5. The line graph shows traffic starting high (about 27–30 vehicles in the
   early frames) and gradually decreasing to about 16–19 vehicles by the
   end, with small fluctuations. Average is 21.91 vehicles per frame.
   Congestion eases as the video progresses.
6. A traffic management department can use this to identify peak periods
   and the dominant vehicle type (cars), set signal timings for peak load,
   plan road/lane capacity, deploy staff where and when congestion is
   highest, and base decisions on measured data instead of estimates.

## Files
- `main.py` — complete program (Tasks 1–5)
- `frame_detection_statistics.csv` — given dataset
- `traffic_video.mp4` — given video (place beside main.py to run)
- `results/traffic_analysis.csv` — processed dataset with Total_Vehicles
- `results/output.txt` — full terminal output of the verified run
- `README.md` — how to run; `VIVA.md` — viva explanation
