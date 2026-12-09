// Lab 06 - Task 3: Reusable revision tracker (ES module)
// The total lives in a closure, so every tracker keeps independent state
// (the same factory pattern as Activity 2's counters).

export function createTracker(start = 0) {
  if (!Number.isFinite(start) || start < 0) {
    throw new Error("createTracker start must be a non-negative number.");
  }
  let total = start;

  return {
    // Rest parameters accept any number of study sessions at once.
    add(...minutes) {
      for (const m of minutes) {
        if (!Number.isFinite(m) || m < 0) {
          throw new Error(`Invalid minutes value: ${m}`);
        }
        total += m;
      }
      return total;
    },
    current() {
      return total;
    },
    reset() {
      total = start;
      return total;
    },
  };
}
