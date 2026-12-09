// Lab 06 - Task 3: two independent trackers in one module script.
import { createTracker } from "./tracker.js";

const revision = createTracker();
const practice = createTracker(10);

const lines = [];
lines.push(`Revision tracker starts at: ${revision.current()} minutes`);
lines.push(`Practice tracker starts at: ${practice.current()} minutes (start = 10)`);
lines.push(`Revision add(30, 45): ${revision.add(30, 45)} minutes`);
lines.push(`Practice add(20): ${practice.add(20)} minutes`);
lines.push(`Revision reset(): ${revision.reset()} minutes`);
lines.push(
  `After resetting revision -> revision: ${revision.current()}, practice: ${practice.current()} ` +
    `(practice is unaffected)`
);
lines.push(`Revision add(15): ${revision.add(15)} minutes`);

console.log(lines.join("\n"));
document.getElementById("output").textContent = lines.join("\n");
