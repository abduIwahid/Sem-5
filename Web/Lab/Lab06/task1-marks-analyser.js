"use strict";

// Lab 06 - Task 1: Safe marks analyser
// Converts and validates raw marks (strings or numbers) without modifying
// the input array. Pass threshold is 50, following Activities 1 and 4.

const PASS_MARK = 50;

function analyseMarks(rawMarks) {
  if (!Array.isArray(rawMarks)) {
    throw new Error("analyseMarks expects an array of marks.");
  }

  // Work on the converted values only; rawMarks itself is never touched.
  const marks = rawMarks.map((raw) => {
    if (typeof raw === "string" && raw.trim() === "") {
      throw new Error("Invalid mark: blank value.");
    }
    if (typeof raw !== "string" && typeof raw !== "number") {
      throw new Error(`Invalid mark: ${String(raw)}`);
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) {
      throw new Error(`Invalid mark: ${String(raw)} is not a number.`);
    }
    if (value < 0 || value > 100) {
      throw new Error(`Invalid mark: ${value} is outside the range 0-100.`);
    }
    return value;
  });

  if (marks.length === 0) {
    return { count: 0, total: 0, average: null, passed: [], highest: null };
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const passed = marks.filter((mark) => mark >= PASS_MARK);
  const highest = marks.reduce((best, mark) => Math.max(best, mark), marks[0]);

  return {
    count: marks.length,
    total,
    average: total / marks.length,
    passed,
    highest,
  };
}

// Demo data: the same four marks as Activity 1.
const demoMarks = ["78", "45", "90", "60"];
const demoResult = analyseMarks(demoMarks);
console.log(
  `Total: ${demoResult.total}; Average: ${demoResult.average.toFixed(2)}; ` +
    `Passed: ${demoResult.passed.join(", ")}; Highest: ${demoResult.highest}`
);
console.log("Empty input:", analyseMarks([]));
try {
  analyseMarks(["80", "abc"]);
} catch (err) {
  console.log(`Caught expected error: ${err.message}`);
}

// Expose for the harness page (also usable from the console).
window.analyseMarks = analyseMarks;
window.PASS_MARK = PASS_MARK;

document.getElementById("run").addEventListener("click", () => {
  const out = document.getElementById("output");
  const lines = [];

  const result = analyseMarks(demoMarks);
  lines.push(`Input (unchanged after the call): ${JSON.stringify(demoMarks)}`);
  lines.push(`Count:   ${result.count}`);
  lines.push(`Total:   ${result.total}`);
  lines.push(`Average: ${result.average.toFixed(2)}`);
  lines.push(`Passed (>= ${PASS_MARK}): ${result.passed.join(", ")} (${result.passed.length} of ${result.count})`);
  lines.push(`Highest: ${result.highest}`);
  lines.push("");
  lines.push(`Empty array: ${JSON.stringify(analyseMarks([]))}`);
  try {
    analyseMarks(["80", "abc"]);
    lines.push("Invalid input: no error thrown (unexpected)");
  } catch (err) {
    lines.push(`Invalid input "abc": threw Error - ${err.message}`);
  }
  try {
    analyseMarks(["105"]);
  } catch (err) {
    lines.push(`Out-of-range input "105": threw Error - ${err.message}`);
  }

  out.textContent = lines.join("\n");
});
document.getElementById("run").click();
