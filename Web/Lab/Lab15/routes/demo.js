// XSS demonstration routes (Activity 3) — TEACHING DEMOS ONLY.
// The -unsafe route is deliberately vulnerable; the -safe route is the fix.
const express = require('express');
const router = express.Router();

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

// TEACHING DEMO ONLY — VULNERABLE: untrusted input reflected straight into
// HTML. ?term=<script>alert(1)</script> is rendered as a real script tag.
router.get('/search-unsafe', (req, res) => {
  res.send(`<h2>Results for: ${req.query.term || ''}</h2>`);
});

// FIXED: escape the input before inserting it into HTML, so the same payload
// is shown as harmless text instead of being executed.
router.get('/search-safe', (req, res) => {
  res.send(`<h2>Results for: ${escapeHtml(req.query.term || '')}</h2>`);
});

module.exports = { router, escapeHtml };
