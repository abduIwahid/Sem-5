const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// Custom rate-limiting middleware (no package):
// counts requests per IP in memory; more than `max` requests
// inside `windowMs` gets a 429 Too Many Requests response.
function rateLimit(max, windowMs) {
  const hits = new Map(); // ip -> array of request timestamps

  return (req, res, next) => {
    const now = Date.now();
    const ip = req.ip;
    // Keep only the timestamps inside the current window
    const recent = (hits.get(ip) || []).filter(t => now - t < windowMs);

    if (recent.length >= max) {
      hits.set(ip, recent);
      return res.status(429).send('429 Too Many Requests: limit is 5 requests per 10 seconds. Please wait and try again.');
    }

    recent.push(now);
    hits.set(ip, recent);
    next();
  };
}

// Applied ONLY to /search: 5 requests per 10 seconds per IP
app.get('/search', rateLimit(5, 10_000), (req, res) => {
  const q = req.query.q || '';
  res.send(`Search results for "${q}": [result 1, result 2, result 3]`);
});

// This route is NOT rate limited, for comparison
app.get('/', (req, res) => {
  res.send('<h1>Lab 10 Task 3 - Rate Limiting</h1><p>Try <a href="/search?q=node">/search?q=node</a> - refresh it more than 5 times in 10 seconds to see the 429 response.</p>');
});

app.listen(3000, () => console.log('Task 3 (rate limit) running on http://localhost:3000'));
