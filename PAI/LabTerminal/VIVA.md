# Viva Preparation — PAI Lab Terminal (Traffic Analysis)

## One-line summary
The program loads a traffic video with OpenCV and extracts/processes one
frame, then analyzes the vehicle-detection CSV with NumPy and Pandas,
visualizes it with Matplotlib, and prints an interpretation.

## Task 1 — OpenCV
- `cv2.VideoCapture(path)` opens the video. `capture.isOpened()` checks it
  opened successfully before doing anything else.
- Video properties come from `capture.get(...)`:
  - `CAP_PROP_FRAME_WIDTH` / `CAP_PROP_FRAME_HEIGHT` → resolution
  - `CAP_PROP_FPS` → frames per second
  - `CAP_PROP_FRAME_COUNT` → total frames
  - Duration = total frames ÷ FPS (seconds).
- Frame at 5 seconds: frame number = FPS × 5.
  `capture.set(cv2.CAP_PROP_POS_FRAMES, fps * 5)` jumps to that frame,
  then `capture.read()` returns `(success, frame)`.
- `cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)` converts BGR → grayscale
  (OpenCV loads images in BGR order, not RGB).
- `cv2.resize(gray, (640, 480))` — note width first, then height.
- `cv2.GaussianBlur(resized, (5, 5), 0)` — 5×5 kernel; blur reduces noise
  and smooths the image. The `0` means sigma is calculated automatically
  from the kernel size.
- `cv2.imshow()` displays, `cv2.waitKey(0)` waits for a key press,
  `cv2.imwrite()` saves. `capture.release()` frees the video file.

## Task 2 — NumPy
- Vehicle columns = numeric columns except frame/timestamp/ID (those are
  not vehicle counts). A ready-made total column is also excluded so it is
  not double-counted.
- `dataframe[columns].to_numpy()` converts to a 2D NumPy array:
  rows = observations, columns = vehicle categories.
- `np.sum(data, axis=1)` → sum across categories = total per record.
  `axis=1` means "along each row"; `axis=0` means "down each column".
- `np.mean(data, axis=0)` → average of each category.
- `np.max(data)` / `np.min(data)` → largest/smallest single count.
- `np.argmax(averages)` → index of the highest average; that index gives
  the category name.
- Why NumPy: fast vectorized operations on whole arrays, no loops needed.

## Task 3 — Pandas
- `pd.read_csv()` loads the CSV into a DataFrame.
- `df.head()` first 5 rows; `df.shape` = (rows, columns);
  `df.dtypes` column types; `df.describe()` count/mean/std/min/quartiles/max.
- `df["Total_Vehicles"] = df[columns].sum(axis=1)` adds the new column.
- `df.to_csv("results/traffic_analysis.csv", index=False)` exports it;
  `index=False` stops Pandas writing its own row numbers into the file.
- DataFrame vs NumPy array: DataFrame has column names and mixed types;
  NumPy array is plain numbers, faster for math.

## Task 4 — Matplotlib
- Bar chart: `plt.bar(categories, totals)` — compares categories.
  Values are written above bars with `plt.text()`. Title, x/y labels and
  `plt.grid(axis="y")` for readability.
- Line graph: `plt.plot(index, Total_Vehicles, marker="o", label=...)` —
  shows change over observations; markers show each data point;
  `plt.legend()` explains the line; grid on.
- Bar chart = comparison between categories.
  Line graph = trend/change over time or observations.
- `plt.savefig()` saves the figure; `plt.tight_layout()` stops labels
  being cut off.

## Task 5 — Interpretation (how each answer is found)
1. Highest-average category → `argmax` of category averages.
2. Grand total → sum of the `Total_Vehicles` column.
3. Busiest observation → `idxmax()` of `Total_Vehicles`.
4. Quietest observation → `idxmin()`.
5. Line graph meaning → peaks = busy periods, dips = quiet periods;
   overall direction = trend (program compares first-half vs second-half
   average).
6. Department use → peak-hour planning, signal timings, road capacity,
   staff deployment at congestion points, data-based decisions.

## Likely viva questions
- Why grayscale before blur? One channel is simpler/faster to process and
  color is not needed for shape/edge work.
- Why Gaussian blur? Noise reduction/smoothing before further processing.
- What is a kernel? A small matrix (here 5×5) slid over the image; each
  output pixel is a weighted average of its neighbours.
- FPS meaning? Frames shown per second; duration = frames ÷ FPS.
- axis=0 vs axis=1? 0 = down columns, 1 = across rows.
- Why not YOLO? The task only asks to analyze the given detection
  statistics, not to detect vehicles; pre-trained models were not allowed.
- What if the video fails to open? `isOpened()` catches it and the program
  prints an error instead of crashing.
- Question 2 (20 marks): demonstrate the lab project — be ready to run it,
  explain the design choices, inputs/outputs, and performance/results.

## Actual results on the given files (verified run, 21 Dec 2026)
- Video: 960x540, 30 FPS, 252 frames, 8.40 seconds. Frame at 5s = frame 150.
- CSV: 252 rows (one per video frame), columns frame, Car, Motorcycle, Bus, Truck.
- Totals across all frames: Car 5061, Bus 190, Truck 169, Motorcycle 101.
  Grand total 5521. Note: the same vehicle appears in many frames, so this
  is a sum of per-frame counts, not 5521 different vehicles.
- Average per frame: Car 20.08, Bus 0.75, Truck 0.67, Motorcycle 0.40.
- Highest average category: Car. Max single count 26 (Car), min 0.
- Busiest frame: 22 (30 vehicles). Quietest frame: 200 (15 vehicles).
- Average traffic 21.91 vehicles/frame; traffic decreases over the video
  (early frames ~27-30, late frames ~16-19), so congestion eases with time.
