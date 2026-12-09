"use strict";

// Lab 07 - Task 1: Workshop registration with a review list
// Extends Activity 3 (same patterns and validation rules) with a programme
// selector and a topic-tags field. Valid entries are added to the review
// list with safe DOM creation (textContent only, never innerHTML with
// untrusted input) and both password fields are excluded from the entry.

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const codePattern = /^[1-4][A-Z]{2}\d{2}[A-Z]{2}\d{3}$/;

function passwordOK(v) {
  return (
    v.length >= 10 &&
    /[A-Z]/.test(v) &&
    /[a-z]/.test(v) &&
    /\d/.test(v) &&
    /[!@#$%]/.test(v) &&
    !/\s/.test(v)
  );
}

// Same split rule as Activity 2: comma/semicolon separated, trimmed,
// empty tags discarded, repeated words removed (Activity 2 dedupe pattern).
function parseTags(text) {
  const cleaned = text.replace(/\b([A-Za-z]+)(\s+\1\b)+/gi, "$1");
  return cleaned
    .split(/\s*[,;]\s*/)
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");
}

function validate(fields) {
  const errors = {};
  if (fields.fullName.trim().length < 2)
    errors.fullName = "Enter a name of 2+ characters.";
  if (!emailPattern.test(fields.email.trim()))
    errors.email = "Enter a valid email.";
  if (!codePattern.test(fields.code.trim()))
    errors.code = "Use the exact workshop code format (e.g. 1AB23CD456).";
  if (!["BSCS", "BSSE"].includes(fields.programme))
    errors.programme = "Select a programme.";
  if (parseTags(fields.tags).length === 0)
    errors.tags = "Enter at least one topic tag.";
  if (!passwordOK(fields.password))
    errors.password =
      "10+ chars, upper/lowercase, digit, symbol, no spaces.";
  if (fields.confirm !== fields.password)
    errors.confirm = "Passwords must match.";
  return errors;
}

const form = document.getElementById("workshopForm");
const reviewList = document.getElementById("reviewList");
const emptyNote = document.getElementById("emptyNote");

function showErrors(errors) {
  for (const name of ["fullName", "email", "code", "programme", "tags", "password", "confirm"]) {
    const slot = document.querySelector(`[data-error-for="${name}"]`);
    if (slot) slot.textContent = errors[name] ?? "";
  }
}

function readFields() {
  return {
    fullName: document.getElementById("fullName").value,
    email: document.getElementById("email").value,
    code: document.getElementById("code").value,
    programme: document.getElementById("programme").value,
    tags: document.getElementById("tags").value,
    password: document.getElementById("password").value,
    confirm: document.getElementById("confirm").value,
  };
}

// Build one review entry entirely with createElement + textContent.
function addReviewEntry(payload) {
  const item = document.createElement("li");
  item.className = "review-entry";

  const heading = document.createElement("strong");
  heading.textContent = `${payload.fullName} (${payload.programme})`;
  item.append(heading);

  const detail = document.createElement("div");
  detail.textContent =
    `Email: ${payload.email} | Workshop code: ${payload.code} | ` +
    `Topics: ${payload.tags.join(", ")}`;
  item.append(detail);

  const json = document.createElement("code");
  json.textContent = JSON.stringify(payload);
  item.append(json);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.dataset.action = "remove";
  remove.textContent = "Remove";
  item.append(remove);

  reviewList.append(item);
  emptyNote.hidden = true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = readFields();
  const errors = validate(fields);
  showErrors(errors);
  if (Object.keys(errors).length > 0) {
    document.getElementById("status").textContent =
      "Please fix the highlighted fields.";
    return;
  }

  // Payload deliberately excludes password and confirm (Activity 3 rule).
  const payload = {
    fullName: fields.fullName.trim(),
    email: fields.email.trim(),
    code: fields.code.trim(),
    programme: fields.programme,
    tags: parseTags(fields.tags),
  };
  addReviewEntry(payload);
  console.log("Valid registration (no passwords):", JSON.stringify(payload));
  document.getElementById("status").textContent =
    "Registration added to the review list.";
  form.reset();
});

// One delegated listener handles Remove for every current and future entry.
reviewList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='remove']");
  if (!button) return;
  button.closest("li").remove();
  if (reviewList.children.length === 0) emptyNote.hidden = false;
});
