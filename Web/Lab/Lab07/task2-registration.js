"use strict";

// Lab 07 - Task 2: Resilient course registration interface
// Extends Activity 5: courses and settings load concurrently with
// Promise.all, the settings' registrationOpen flag enables/disables the
// POST button, and HTTP, JSON-parsing and network failures are reported
// distinctly, with automatic retry (with timeout) and a manual Reload
// button as the visible recovery.

class HttpError extends Error {
  constructor(status) {
    super(`HTTP ${status}`);
    this.name = "HttpError";
    this.status = status;
  }
}
class ParseError extends Error {
  constructor(url) {
    super(`Invalid JSON received from ${url}`);
    this.name = "ParseError";
  }
}
class NetworkError extends Error {
  constructor(cause) {
    super(
      cause && cause.name === "AbortError"
        ? "Request timed out"
        : "Network error - check your connection"
    );
    this.name = "NetworkError";
  }
}

// One attempt, bounded by a timeout via AbortController.
async function fetchOnce(url, options = {}, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    throw new NetworkError(err);
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) throw new HttpError(response.status);
  try {
    return await response.json();
  } catch {
    throw new ParseError(url);
  }
}

// Retry transient failures (network/timeout and HTTP 5xx) with a short
// backoff; HTTP 4xx and JSON parse errors fail immediately.
async function requestJSON(url, options = {}, { timeoutMs = 5000, maxRetries = 2 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fetchOnce(url, options, timeoutMs);
    } catch (err) {
      lastError = err;
      const retryable =
        err instanceof NetworkError ||
        (err instanceof HttpError && err.status >= 500);
      if (!retryable || attempt === maxRetries) throw err;
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }
  throw lastError;
}

function describeError(err) {
  if (err instanceof HttpError) return `Server error (${err.message}).`;
  if (err instanceof ParseError) return `Data error (${err.message}).`;
  if (err instanceof NetworkError) return `Connection problem (${err.message}).`;
  return `Unexpected error (${err.message}).`;
}

const select = document.getElementById("course");
const submitBtn = document.getElementById("submitBtn");
const reloadBtn = document.getElementById("reloadBtn");
const status = document.getElementById("status");
const courseList = document.getElementById("courseList");
const form = document.getElementById("regForm");

let settings = { registrationOpen: false, registrationEndpoint: "api/registrations" };

async function loadData() {
  status.textContent = "Loading courses and settings...";
  status.className = "";
  submitBtn.disabled = true;
  try {
    // Concurrent load, as in Activity 4's loadTogether / Activity 5's GET.
    const [courses, loadedSettings] = await Promise.all([
      requestJSON("courses.json", {}, loadedSettingsRetry()),
      requestJSON("settings.json", {}, loadedSettingsRetry()),
    ]);
    settings = loadedSettings;

    select.replaceChildren(new Option("Select a course", ""));
    courseList.replaceChildren();
    for (const course of courses) {
      select.append(new Option(course.title, course.id));
      const item = document.createElement("li");
      item.textContent = `${course.title} (${course.id})`;
      courseList.append(item);
    }

    submitBtn.disabled = !settings.registrationOpen;
    status.textContent = settings.registrationOpen
      ? `Loaded ${courses.length} courses. Registration is open (${settings.term}).`
      : `Loaded ${courses.length} courses. Registration is currently closed.`;
    console.log(`Together: courses (${courses.length}), settings (registrationOpen=${settings.registrationOpen})`);
  } catch (err) {
    status.textContent =
      `Could not load data: ${describeError(err)} Use Reload to try again.`;
    status.className = "error-text";
    submitBtn.disabled = true;
  }
}

// Settings are needed before their own retry values are known, so the
// loader uses the manual's defaults (5 s timeout, 2 retries).
function loadedSettingsRetry() {
  return { timeoutMs: 5000, maxRetries: 2 };
}

reloadBtn.addEventListener("click", loadData);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!settings.registrationOpen) {
    status.textContent = "Registration is closed.";
    return;
  }
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !select.value) {
    status.textContent = "Enter a valid name, email and course before submitting.";
    status.className = "error-text";
    return;
  }
  submitBtn.disabled = true;
  try {
    const saved = await requestJSON(
      settings.registrationEndpoint,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course: select.value }),
      },
      {
        timeoutMs: settings.requestTimeoutMs ?? 5000,
        maxRetries: settings.maxRetries ?? 2,
      }
    );
    status.textContent = `Created registration ${saved.id}.`;
    status.className = "";
    form.reset();
  } catch (err) {
    // On a plain static server there is no POST endpoint, so this branch
    // is the expected demo outcome there; the failure type stays visible
    // and the form can simply be submitted again.
    status.textContent =
      `Submission failed: ${describeError(err)} Your entries are kept - you can try again.`;
    status.className = "error-text";
  } finally {
    submitBtn.disabled = !settings.registrationOpen;
  }
});

loadData();
