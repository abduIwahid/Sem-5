# Lab 06 - Verification

Method: served the folder with `python3 -m http.server` and loaded every
harness page in headless Chromium (Playwright), collecting console errors
and page errors, then compared the displayed output against hand
calculations from the manual's data. Date: 9 December 2026.

## Console / page errors

| Page | Console errors | Page errors |
|---|---|---|
| task1.html | 0 | 0 |
| task2.html | 0 | 0 |
| task3.html | 0 | 0 |

## Spot-checked output

- **Task 1** (Activity 1 data 78, 45, 90, 60): Count 4, Total 273,
  Average 68.25, Passed (>= 50): 78, 90, 60, Highest 90 - matches the
  manual's Activity 1 result (Total 273, Average 68.25). Empty array
  returns all zeros/null with no NaN. `"abc"` and `"105"` each throw a
  clear Error. Input array shown unchanged after the call.
- **Task 2** (Activity 3 catalogue): stock value PKR 11000 - matches the
  manual's Activity 3 expected output. Search "javascript" matches
  JavaScript Lab; discounted available copies PKR 900 and PKR 1800 (10%
  off); ascending ranking 1000 -> 1500 -> 2000; some = true, every =
  false; original catalogue verified unchanged after the call.
- **Task 3**: revision tracker add(30, 45) = 75, practice tracker
  (start 10) add(20) = 30; after revision reset() it reads 0 while
  practice still reads 30 - closure independence confirmed.

All checks passed.
