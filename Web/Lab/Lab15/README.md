# Lab 15: Web Application Security

CSC336 Web Technologies — Abdul Wahid (FA24-BAI-024), BS AI, COMSATS Attock.

The Lab 12 API hardened with the lab manual's security baseline: bcrypt password
storage, helmet security headers, an explicit CORS allow-list, rate limiting on
the login route, NoSQL-injection and XSS demonstrations with their fixes, and
short-lived (2-minute) JWTs. Users live in an in-memory store (`data/store.js`)
with the same shapes as the manual's MongoDB version, so the lab runs anywhere.

The routes marked **TEACHING DEMO ONLY** (`login-unsafe`, `search-unsafe`, and
`stored-password`) are deliberately insecure so the attacks can be demonstrated
in class. Never use those patterns in real code.

## How to run

```bash
npm install
npm start          # node server.js
```

Server: `http://localhost:3015` (override with `PORT`). Optional env var:
`JWT_SECRET` (a development default is built in).

## Demo user (seeded, password stored as a bcrypt hash)

| Username | Password    | Role  |
|----------|-------------|-------|
| admin    | admin12345  | admin |

New users can be created with `POST /api/auth/register` (password must be 8+
characters; it is hashed with bcrypt before saving).

## Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/health` | Health check; handy for inspecting helmet headers with `curl -I` |
| POST | `/api/auth/register` | Register (Activity 1: bcrypt hashing; 400 for passwords under 8 chars) |
| POST | `/api/auth/login` | Login — **rate limited: 5 attempts / 10 min / IP, then 429** (Activity 2). Issues a JWT with **`expiresIn: '2m'`** (Task 1) |
| POST | `/api/auth/login-safe` | Fixed login (Activity 3): object payloads rejected with 400; password checked only via `bcrypt.compare` |
| POST | `/api/auth/login-unsafe` | **TEACHING DEMO ONLY** — vulnerable login: `password: { "$ne": null }` logs in as any user |
| GET | `/api/protected` | Protected route (`Authorization: Bearer <token>`); used to demonstrate token expiry and re-login |
| GET | `/search-safe?term=` | Fixed reflected-XSS demo: input is HTML-escaped |
| GET | `/search-unsafe?term=` | **TEACHING DEMO ONLY** — vulnerable: input reflected into HTML raw |
| GET | `/api/demo/stored-password/:username` | **TEACHING DEMO ONLY** — shows the stored password value so the class can confirm it is a bcrypt hash, not plaintext |

## Security measures in place (Activities 1–3)

- **bcrypt password storage** — `bcrypt.hash(password, 10)` on register;
  `bcrypt.compare` on login. Plaintext is never stored.
- **helmet** — sets Content-Security-Policy, Strict-Transport-Security,
  X-Content-Type-Options `nosniff`, X-Frame-Options `SAMEORIGIN`, and more on
  every response (full list in `task2-security-checklist.md`).
- **CORS allow-list** — only `http://localhost:5173` is allowed; other origins
  receive no `Access-Control-Allow-Origin` header.
- **Rate limiting** — `express-rate-limit` on `POST /api/auth/login`:
  max 5 per 10 minutes per IP, 6th attempt returns 429.
- **NoSQL-injection defence** — type validation before any lookup, plus
  `express-mongo-sanitize` stripping keys starting with `$` or containing `.`.
  The vulnerable demo router is mounted *before* the sanitizer on purpose, so
  the attack can be shown — and so it is obvious the sanitizer would stop it.
- **XSS defence** — `escapeHtml()` escapes `& < > " '` before untrusted input
  is inserted into HTML.

## Graded tasks implemented

1. **Token expiry and re-login** — JWT `expiresIn` reduced from Lab 12's `1h`
   to `'2m'` (`routes/auth.js`). After expiry, `requireAuth` rejects the token
   with `401 { success: false, error: "Invalid or expired token" }`; logging in
   again at `POST /api/auth/login` issues a fresh, working token. Evidence:
   `VERIFY.md` sections B1–B4 (including a real-time expiry run).
2. **Security header/report checklist** — `task2-security-checklist.md`: every
   header helmet actually added to this app's responses, with one sentence on
   what each protects against, plus the rest of the app's security checklist.
3. **OWASP Top 10 mapping** — `task3-owasp-mapping.md`: weak password storage,
   NoSQL injection, XSS, CORS misconfiguration and missing rate limiting mapped
   to their OWASP Top 10 (2021) categories, plus A01 Broken Access Control as
   the additional category to research.

## Structure

```
server.js                app entry; helmet, CORS, sanitizer, mounts, 404/error handlers
routes/auth.js           register, rate-limited login (2m JWT), login-safe
routes/loginUnsafe.js    TEACHING DEMO ONLY: vulnerable NoSQL-injection login
routes/demo.js           XSS demos: /search-unsafe (vulnerable) and /search-safe (escaped)
middleware/requireAuth.js  JWT verification (401 on missing/invalid/expired)
data/store.js            in-memory users, bcrypt-hashed passwords
```

See `VERIFY.md` for curl evidence of every behaviour above.
