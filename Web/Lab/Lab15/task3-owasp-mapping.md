# Lab 15 — Task 3: OWASP Top 10 Mapping

Each vulnerability class covered in this lab is mapped to its category in the
OWASP Top 10 (2021), with the defence as implemented in this folder's app
(`server.js`, `routes/auth.js`, `routes/demo.js`).

| Vulnerability class covered in this lab | OWASP Top 10 (2021) category | How this app addresses it |
|-----------------------------------------|------------------------------|---------------------------|
| Weak password storage (passwords saved in plaintext) | **A02:2021 — Cryptographic Failures** (sensitive data stored without adequate protection; weak/absent hashing of credentials) | Passwords are hashed with `bcrypt.hash(password, 10)` before storage and verified with `bcrypt.compare`; the stored value is a `$2a$10$...` hash, never the plaintext (Activity 1). |
| NoSQL injection (untrusted body passed straight into a query, e.g. `password: { "$ne": null }`) | **A03:2021 — Injection** | Inputs are type-validated (`typeof password !== 'string'` returns 400) and passwords are only checked with `bcrypt.compare`, never used as query operators; `express-mongo-sanitize` additionally strips `$`/`.` keys as defence in depth (Activity 3, `/api/auth/login-safe` vs the labelled `/api/auth/login-unsafe` demo). |
| Cross-Site Scripting — XSS (untrusted input reflected into HTML unescaped) | **A03:2021 — Injection** (in the 2021 list XSS is folded into Injection; it was the separate A07 in the 2017 list) | Reflected output is passed through `escapeHtml()` before being inserted into HTML, so a `<script>` payload is displayed as harmless text (Activity 3, `/search-safe` vs the labelled `/search-unsafe` demo); helmet's Content-Security-Policy adds a second layer. |
| CORS misconfiguration (`cors()` allow-all, trusting any origin) | **A05:2021 — Security Misconfiguration** | CORS is configured with an explicit allow-list — only `http://localhost:5173` receives an `Access-Control-Allow-Origin` header; other origins get none (Activity 2). |
| Missing rate limiting (unlimited attempts against `/login`) | **A04:2021 — Insecure Design** (missing/threat-modelled-out abuse controls; it is also the enabling weakness behind the credential-stuffing and brute-force attacks grouped under A07:2021 — Identification and Authentication Failures) | `express-rate-limit` caps `POST /api/auth/login` at 5 attempts per 10 minutes per IP; the 6th attempt returns HTTP 429 (Activity 2). |

## One additional Top 10 category NOT covered in this lab — for further research

**A01:2021 — Broken Access Control.** This lab authenticates users (who are
you?) but barely touches authorisation (what may you do?): nothing here checks,
for example, whether the owner of one account may read or modify another
account's resources by changing an ID in the URL (an IDOR — Insecure Direct
Object Reference), or whether a low-privilege role can reach an admin-only
function. Broken Access Control is the most common category in the 2021 Top 10,
and the standard defences are: deny by default, enforce ownership/role checks on
the server for every request (never trust the client to hide the button), and
log and alert on repeated access-control failures. Students should research
this category on their own and audit the Lab 12 API's routes against it —
Lab 12's Task 2 (admin-only DELETE) is a first, small example of exactly this
class of control.
