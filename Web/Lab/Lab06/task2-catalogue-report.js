"use strict";

// Lab 06 - Task 2: Non-mutating catalogue report
// Uses the Activity 3 catalogue. Every transformation works on copies
// (spread / map / slice), so the original array and prices never change.

const books = [
  { id: 1, title: "HTML Essentials", price: 1000, stock: 5 },
  { id: 2, title: "CSS Layouts", price: 1500, stock: 0 },
  { id: 3, title: "JavaScript Lab", price: 2000, stock: 3 },
];

// Normalise whitespace only (trim + collapse runs of spaces); the
// catalogue's own casing (HTML, JavaScript) is kept intact.
function normaliseTitle(title) {
  return title.trim().replace(/\s+/g, " ");
}

function buildReport(books, searchText, discount = 0.10) {
  if (!Array.isArray(books)) {
    throw new Error("buildReport expects an array of books.");
  }
  const query = String(searchText ?? "").trim().toLowerCase();

  // Normalised copies of every book.
  const normalised = books.map((b) => ({ ...b, title: normaliseTitle(b.title) }));

  // Case-insensitive search over the normalised titles (empty query = all).
  const matches = normalised.filter(
    (b) => query === "" || b.title.toLowerCase().includes(query)
  );

  // Discounted copies of the available books, as in Activity 3.
  const discounted = normalised
    .filter((b) => b.stock > 0)
    .map((b) => ({ ...b, price: Math.round(b.price * (1 - discount) * 100) / 100 }));

  const stockValue = books.reduce((sum, b) => sum + b.price * b.stock, 0);

  // Ascending price ranking, sorted on a copy so the input order survives.
  const ranking = [...normalised].sort((a, b) => a.price - b.price);

  return {
    titles: normalised.map((b) => b.title),
    matches,
    firstMatch: matches.find((b) => b.title.toLowerCase().includes(query)) ?? null,
    discounted,
    stockValue,
    ranking,
    anyAvailable: books.some((b) => b.stock > 0),
    allInStock: books.every((b) => b.stock > 0),
  };
}

const report = buildReport(books, "javascript");
console.log(
  `Available titles: ${report.titles.join(", ")}; Stock value: PKR ${report.stockValue}; ` +
    `Found: ${report.firstMatch ? report.firstMatch.title : "none"}`
);
console.log("Original catalogue after buildReport:", JSON.stringify(books));

window.buildReport = buildReport;
window.books = books;

document.getElementById("run").addEventListener("click", () => {
  const before = JSON.stringify(books);
  const r = buildReport(books, "javascript", 0.10);
  const all = buildReport(books, "");
  const lines = [
    `Normalised titles: ${r.titles.join(" | ")}`,
    `Search "javascript" matches: ${r.matches.map((b) => b.title).join(", ")}`,
    `First match (find): ${r.firstMatch.title}`,
    `Discounted available copies (10% off): ` +
      r.discounted.map((b) => `${b.title} = PKR ${b.price}`).join("; "),
    `Total stock value (reduce): PKR ${r.stockValue}`,
    `Price ranking ascending (sort on a copy): ` +
      r.ranking.map((b) => `${b.title} (PKR ${b.price})`).join(" -> "),
    `Any available (some): ${r.anyAvailable}`,
    `All in stock (every): ${r.allInStock}`,
    `Empty search returns all books: ${all.matches.length} matches`,
    `Original catalogue unchanged: ${JSON.stringify(books) === before} - ${before}`,
  ];
  document.getElementById("output").textContent = lines.join("\n");
});
document.getElementById("run").click();
