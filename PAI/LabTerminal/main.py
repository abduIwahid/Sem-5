"""
Programming for AI (AIC270) - Lab Terminal
Traffic Analysis using OpenCV, NumPy, Pandas and Matplotlib.

Place these two files beside main.py (or in the folder you run it from):
    traffic_video.mp4
    frame_detection_statistics.csv

Run:
    python main.py

All outputs are saved in the results/ folder.
"""

import os

import cv2
import matplotlib
import numpy as np
import pandas as pd

# Use a non-interactive backend only when no display is available (e.g. a
# server). On a normal laptop the charts and frames open in windows.
if not os.environ.get("DISPLAY") and os.name != "nt":
    matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RESULTS_DIR = os.path.join(BASE_DIR, "results")


def find_file(filename):
    """Find an input file beside the script or in the current folder."""
    for folder in (BASE_DIR, os.getcwd()):
        path = os.path.join(folder, filename)
        if os.path.exists(path):
            return path
    return os.path.join(BASE_DIR, filename)


def show_image(window_name, image):
    """Display an image; skip quietly on machines without a display."""
    try:
        cv2.imshow(window_name, image)
        cv2.waitKey(0)
        cv2.destroyWindow(window_name)
    except cv2.error:
        print(f"(No display available, '{window_name}' was saved instead.)")


# ----------------------------------------------------------------------
# Task 1: Video Processing Using OpenCV
# ----------------------------------------------------------------------
def process_video(video_path):
    print("\n========== TASK 1: VIDEO PROCESSING (OpenCV) ==========")

    capture = cv2.VideoCapture(video_path)
    if not capture.isOpened():
        print(f"Error: could not open video file: {video_path}")
        return

    print("Video opened successfully.")

    width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fps = capture.get(cv2.CAP_PROP_FPS)
    total_frames = int(capture.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = total_frames / fps if fps else 0

    print(f"Video width       : {width} pixels")
    print(f"Video height      : {height} pixels")
    print(f"Frames per second : {fps:.2f} FPS")
    print(f"Total frames      : {total_frames}")
    print(f"Video duration    : {duration:.2f} seconds")

    # Jump to the frame at approximately 5 seconds.
    frame_at_5_seconds = int(fps * 5) if fps else 0
    frame_at_5_seconds = min(frame_at_5_seconds, max(total_frames - 1, 0))
    capture.set(cv2.CAP_PROP_POS_FRAMES, frame_at_5_seconds)

    success, frame = capture.read()
    capture.release()

    if not success or frame is None:
        print("Error: could not extract a frame from the video.")
        return

    print(f"Extracted frame number: {frame_at_5_seconds} (approx. 5 seconds)")
    show_image("Extracted Frame (5 seconds)", frame)

    # Convert to grayscale, resize to 640x480, apply 5x5 Gaussian blur.
    grayscale = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    resized = cv2.resize(grayscale, (640, 480))
    blurred = cv2.GaussianBlur(resized, (5, 5), 0)

    show_image("Grayscale Resized Frame (640x480)", resized)
    show_image("Gaussian Blurred Frame (5x5)", blurred)

    cv2.imwrite(os.path.join(RESULTS_DIR, "extracted_frame.jpg"), frame)
    cv2.imwrite(os.path.join(RESULTS_DIR, "grayscale_resized.jpg"), resized)
    cv2.imwrite(os.path.join(RESULTS_DIR, "gaussian_blurred.jpg"), blurred)
    print("Saved: results/extracted_frame.jpg")
    print("Saved: results/grayscale_resized.jpg")
    print("Saved: results/gaussian_blurred.jpg")


# ----------------------------------------------------------------------
# Helper: identify the vehicle-count columns
# ----------------------------------------------------------------------
def vehicle_columns(dataframe):
    """Return numeric columns that represent vehicle counts.

    Frame numbers, timestamps and ID fields are excluded, as required.
    """
    excluded_words = ("frame", "time", "timestamp", "date", "id", "index", "second")
    numeric = dataframe.select_dtypes(include=[np.number]).columns.tolist()
    columns = [
        column
        for column in numeric
        if not any(word in column.lower() for word in excluded_words)
    ]
    # If the dataset also has a ready-made total column, do not count it
    # again as a vehicle category.
    columns = [c for c in columns if "total" not in c.lower()]
    return columns


# ----------------------------------------------------------------------
# Task 2: Numerical Analysis Using NumPy
# ----------------------------------------------------------------------
def numpy_analysis(dataframe, columns):
    print("\n========== TASK 2: NUMERICAL ANALYSIS (NumPy) ==========")
    print("Vehicle count columns:", columns)

    vehicle_data = dataframe[columns].to_numpy(dtype=float)
    print("NumPy array shape (rows, categories):", vehicle_data.shape)

    total_per_record = np.sum(vehicle_data, axis=1)
    average_per_category = np.mean(vehicle_data, axis=0)
    maximum = np.max(vehicle_data)
    minimum = np.min(vehicle_data)
    highest_category = columns[int(np.argmax(average_per_category))]

    print("\nTotal vehicles in each record:")
    print(total_per_record.astype(int))

    print("\nAverage vehicle count per category:")
    for column, average in zip(columns, average_per_category):
        print(f"  {column}: {average:.2f}")

    print(f"\nMaximum vehicle count in the data: {maximum:.0f}")
    print(f"Minimum vehicle count in the data: {minimum:.0f}")
    print(f"Category with the highest average count: {highest_category}")

    return total_per_record, average_per_category, highest_category


# ----------------------------------------------------------------------
# Task 3: Data Analysis Using Pandas
# ----------------------------------------------------------------------
def pandas_analysis(dataframe):
    print("\n========== TASK 3: DATA ANALYSIS (Pandas) ==========")

    print("\nFirst five records:")
    print(dataframe.head())

    print(f"\nTotal rows   : {dataframe.shape[0]}")
    print(f"Total columns: {dataframe.shape[1]}")

    print("\nColumn names and data types:")
    print(dataframe.dtypes)

    print("\nDescriptive statistics:")
    print(dataframe.describe(include="all"))

    columns = vehicle_columns(dataframe)
    dataframe["Total_Vehicles"] = dataframe[columns].sum(axis=1)

    print("\nUpdated DataFrame with Total_Vehicles column:")
    print(dataframe.head(10))

    output_path = os.path.join(RESULTS_DIR, "traffic_analysis.csv")
    dataframe.to_csv(output_path, index=False)
    print(f"\nSaved: {output_path}")

    return dataframe, columns


# ----------------------------------------------------------------------
# Task 4: Data Visualization Using Matplotlib
# ----------------------------------------------------------------------
def create_visualizations(dataframe, columns):
    print("\n========== TASK 4: VISUALIZATION (Matplotlib) ==========")

    # A. Bar chart: total vehicles in each category.
    totals = dataframe[columns].sum()
    plt.figure(figsize=(10, 6))
    bars = plt.bar(totals.index, totals.values, color="steelblue", edgecolor="black")
    for bar, value in zip(bars, totals.values):
        plt.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height(),
            f"{int(value)}",
            ha="center",
            va="bottom",
            fontsize=11,
            fontweight="bold",
        )
    plt.title("Total Vehicles Detected in Each Category")
    plt.xlabel("Vehicle Category")
    plt.ylabel("Total Number of Vehicles")
    plt.grid(axis="y", linestyle="--", alpha=0.6)
    plt.tight_layout()
    bar_path = os.path.join(RESULTS_DIR, "bar_chart_vehicle_categories.png")
    plt.savefig(bar_path, dpi=150)
    print(f"Saved: {bar_path}")
    plt.show()
    plt.close()

    # B. Line graph: total vehicles across observations.
    plt.figure(figsize=(11, 6))
    plt.plot(
        dataframe.index,
        dataframe["Total_Vehicles"],
        marker="o",
        linestyle="-",
        color="darkorange",
        label="Total Vehicles",
    )
    plt.title("Total Vehicles Across Observations")
    plt.xlabel("Observation / Record Number")
    plt.ylabel("Total Number of Vehicles")
    plt.legend()
    plt.grid(True, linestyle="--", alpha=0.6)
    plt.tight_layout()
    line_path = os.path.join(RESULTS_DIR, "line_graph_traffic_volume.png")
    plt.savefig(line_path, dpi=150)
    print(f"Saved: {line_path}")
    plt.show()
    plt.close()


# ----------------------------------------------------------------------
# Task 5: Interpretation of Results
# ----------------------------------------------------------------------
def interpret_results(dataframe, highest_category):
    print("\n========== TASK 5: INTERPRETATION OF RESULTS ==========")

    total_vehicles = int(dataframe["Total_Vehicles"].sum())
    highest_row = dataframe["Total_Vehicles"].idxmax()
    lowest_row = dataframe["Total_Vehicles"].idxmin()
    # Report the frame number when the dataset has one, else the row index.
    frame_column = next(
        (c for c in dataframe.columns if "frame" in c.lower()), None
    )
    if frame_column:
        highest_observation = int(dataframe.loc[highest_row, frame_column])
        lowest_observation = int(dataframe.loc[lowest_row, frame_column])
    else:
        highest_observation = int(highest_row)
        lowest_observation = int(lowest_row)
    highest_value = int(dataframe["Total_Vehicles"].max())
    lowest_value = int(dataframe["Total_Vehicles"].min())
    average_traffic = dataframe["Total_Vehicles"].mean()

    # Simple trend: compare the first half with the second half.
    half = max(len(dataframe) // 2, 1)
    first_half = dataframe["Total_Vehicles"].iloc[:half].mean()
    second_half = dataframe["Total_Vehicles"].iloc[half:].mean()
    if second_half > first_half:
        trend = "traffic volume generally increases over the observations"
    elif second_half < first_half:
        trend = "traffic volume generally decreases over the observations"
    else:
        trend = "traffic volume stays almost constant over the observations"

    print(f"1. Vehicle category with the highest average count: {highest_category}")
    print(f"2. Total number of vehicles in the dataset: {total_vehicles}")
    print(
        f"3. Highest traffic at observation {highest_observation} "
        f"({highest_value} vehicles)."
    )
    print(
        f"4. Lowest traffic at observation {lowest_observation} "
        f"({lowest_value} vehicles)."
    )
    print(
        "5. The line graph shows how total traffic changes from one "
        f"observation to the next. Here {trend}, with an average of "
        f"{average_traffic:.2f} vehicles per observation. Peaks show busy "
        "periods and dips show quiet periods."
    )
    print(
        "6. A traffic management department can use this analysis to find "
        "peak hours, identify the most common vehicle types, plan signal "
        "timings and road capacity, deploy traffic staff where congestion "
        "is highest, and make data-based decisions instead of guessing."
    )


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)

    video_path = find_file("traffic_video.mp4")
    csv_path = find_file("frame_detection_statistics.csv")

    # Task 1
    process_video(video_path)

    # Load the dataset once; Tasks 2 and 3 both use it.
    dataframe = pd.read_csv(csv_path)
    columns = vehicle_columns(dataframe)

    # Task 2
    _, _, highest_category = numpy_analysis(dataframe, columns)

    # Task 3
    dataframe, columns = pandas_analysis(dataframe)

    # Task 4
    create_visualizations(dataframe, columns)

    # Task 5
    interpret_results(dataframe, highest_category)

    print("\nAll tasks completed. Outputs are in the results/ folder.")


if __name__ == "__main__":
    main()
