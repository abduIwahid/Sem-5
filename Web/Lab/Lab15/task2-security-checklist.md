# Lab 15 — Task 2: Security Header / Report Checklist

App under test: the secured Lab 12 API in this folder (`server.js`), with
`helmet()` enabled as global middleware (Activity 2). Method: the headers below
are the ones actually returned by this app — captured with
`curl -I http://localhost:3015/health` on the running server (full capture in
`VERIFY.md`, section A15). One sentence per header states what it protects against.

## Response headers added by helmet (observed live)

| Header | Value returned by this app | What it protects against |
|--------|----------------------------|--------------------------|
| Content-Security-Policy | `default-src 'self'; base-uri 'self'; font-src 'self' https: data:; form-action 'self'; frame-ancestors 'self'; img-src 'self' data:; object-src 'none'; script-src 'self'; script-src-attr 'none'; style-src 'self' https: 'unsafe-inline'; upgrade-insecure-requests` | It restricts which sources the browser may load scripts, styles, images and other resources from, so injected or third-party content cannot easily execute — a defence-in-depth layer against XSS and data exfiltration. |
| Strict-Transport-Security | `max-age=15552000; includeSubDomains` | It forces browsers to use HTTPS for this host (including subdomains) for the next 180 days, preventing protocol-downgrade and man-in-the-middle attacks on later visits. |
| X-Content-Type-Options | `nosniff` | It stops browsers from MIME-sniffing a response into a different content type than the server declared, which prevents a uploaded/file response being executed as script. |
| X-Frame-Options | `SAMEORIGIN` | It prevents other sites from embedding this app in a frame or iframe, protecting users against clickjacking. |
| Referrer-Policy | `no-referrer` | It stops the browser sending a `Referer` header with requests, so URLs (which may contain sensitive paths or tokens) are not leaked to third-party sites. |
| X-DNS-Prefetch-Control | `off` | It disables browser DNS prefetching, preventing the browser from resolving links on the page in advance and leaking which links a user is about to visit. |
| X-Download-Options | `noopen` | It prevents older Internet Explorer from opening downloaded files directly in the site's security context, which could otherwise turn a download into script execution. |
| X-Permitted-Cross-Domain-Policies | `none` | It forbids Adobe Flash / Acrobat cross-domain policy files from granting other domains access to this app's responses. |
| Cross-Origin-Opener-Policy | `same-origin` | It isolates this app's browsing context from cross-origin windows, so a malicious page that opens this app cannot script against its window object (helps against Spectre-style side channels). |
| Cross-Origin-Resource-Policy | `same-origin` | It prevents other origins from loading this app's resources into their pages, blocking cross-origin data theft of responses. |
| Origin-Agent-Cluster | `?1` | It asks the browser to isolate this origin into its own agent cluster, giving process-level isolation from other sites as a Spectre mitigation. |
| X-XSS-Protection | `0` | It explicitly disables the legacy browser XSS auditor, which is itself exploitable and can block legitimate content; modern protection comes from the Content-Security-Policy above instead. |

Note: helmet also removes the `X-Powered-By: Express` header, so responses no
longer advertise the server framework to attackers fingerprinting the stack.

## Rest of the security checklist for this app (Activity 2 settings)

| Check | Setting in this app | Status |
|-------|---------------------|--------|
| Security headers on every response | `app.use(helmet())` in `server.js` | Done — headers above observed with `curl -I` |
| CORS restricted to a known origin | `cors({ origin: ['http://localhost:5173'], methods: ['GET','POST','PUT','DELETE'] })` | Done — an allowed origin receives `Access-Control-Allow-Origin: http://localhost:5173`; `http://evil.example.com` receives none (VERIFY.md A16–A17) |
| Rate limiting on the sensitive route | `loginLimiter`: max 5 attempts per 10 minutes per IP on `POST /api/auth/login` | Done — 6th attempt returns 429 (VERIFY.md C1) |
| Passwords never stored in plaintext | `bcrypt.hash(password, 10)` before saving; `bcrypt.compare` on login | Done — stored value is a `$2a$10$...` hash (VERIFY.md A2–A3) |
| NoSQL injection defence | Type validation in `login-safe`/`login` + `express-mongo-sanitize` stripping `$`/`.` keys | Done — `{"$ne": null}` payload rejected with 400 (VERIFY.md A10) |
| XSS defence on reflected output | `escapeHtml()` in `routes/demo.js` (`/search-safe`) | Done — payload returned as `&lt;script&gt;...` text (VERIFY.md A14) |
| Short-lived access tokens | JWT `expiresIn: '2m'` (Task 1) | Done — expired token rejected with 401; re-login issues a fresh token (VERIFY.md B1–B4) |
| Consistent error responses, no stack traces to clients | 404 handler + central error middleware returning `{ success: false, error }` | Done |
