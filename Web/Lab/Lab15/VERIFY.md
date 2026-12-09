# Lab 15 — VERIFY.md

All evidence below was captured live with curl against the app in this folder
(`PORT=3015 node server.js`, Node v24) on 2026-12-09, in three runs (A, B, C).
Separate runs were used so the login rate limiter's 5-attempt window from one
test could not pollute the next. Every check passed.

## Phase A — bcrypt, login, injection, XSS, headers, CORS

Verified: register returns 201; the stored password for both the newly
registered user and the seeded admin is a bcrypt hash (`$2a$10$...`), never
plaintext; a short password is rejected with 400; login works and issues a
token whose claims show a **120-second lifetime (exp − iat = 120)**, i.e.
Task 1's `expiresIn: '2m'`; the fresh token opens `/api/protected` (200) and a
missing token is rejected (401); the NoSQL injection payload
`{ "username": "admin", "password": { "$ne": null } }` succeeds against the
labelled vulnerable demo route (`{"success":true}`) but is rejected with 400
by `/api/auth/login-safe`, where the correct password still works and a wrong
one fails; the XSS payload `<script>alert(1)</script>` is reflected raw by the
labelled `/search-unsafe` demo and escaped
(`&lt;script&gt;alert(1)&lt;/script&gt;`) by `/search-safe`; helmet's headers
are present in the `curl -I` response; CORS returns
`Access-Control-Allow-Origin` only for the allow-listed origin.

```
=== A1 Register new user (Activity 1) ===
{"success":true,"data":{"id":2,"username":"wahid"}} [HTTP 201]
=== A2 Stored password for wahid (bcrypt hash, not plaintext) ===
{"success":true,"data":{"username":"wahid","storedPassword":"$2a$10$Dw8SsoySBe0fJUr5SItmZuDIj1kp3hT8ch7LhWkZWfwPAYp0oazGu"}}
=== A3 Stored password for seeded admin ===
{"success":true,"data":{"username":"admin","storedPassword":"$2a$10$vD6H67J5.1bmrhC1wH/Pk.urj5YLIVYEVLjOgFfh4RiIi9hOUGgVi"}}
=== A4 Register short password rejected 400 ===
{"success":false,"error":"Username and an 8+ character password are required"} [HTTP 400]
=== A5 Login works (Task 1: 2m token) ===
{"success":true,"data":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJ3YWhpZCIsInJvbGUiOiJzdGFmZiIsImlhdCI6MTc5NjgxMjAxNCwiZXhwIjoxNzk2ODEyMTM0fQ.TRuZq_cLdp-VdeMF592gUMyW0VX_fLzPsCDOJjL9QcQ","e
=== A6 Token lifetime claims (exp - iat should be 120s) ===
iat=1796812015 exp=1796812135 lifetime=120s
=== A7 Protected route with fresh token ===
{"success":true,"data":{"message":"Hello wahid","user":{"id":2,"username":"wahid","role":"staff","iat":1796812015,"exp":1796812135}}} [HTTP 200]
=== A8 Protected route without token 401 ===
{"success":false,"error":"No token provided"} [HTTP 401]
=== A9 Injection UNSAFE demo: password={$ne:null} logs in without real password ===
{"success":true} [HTTP 200]
=== A10 Injection SAFE: same payload rejected 400 ===
{"success":false,"error":"Invalid input"} [HTTP 400]
=== A11 Injection SAFE: correct password still works ===
{"success":true}
=== A12 Injection SAFE: wrong password fails ===
{"success":false}
=== A13 XSS UNSAFE demo: script tag reflected raw ===
<h2>Results for: <script>alert(1)</script></h2>
=== A14 XSS SAFE: payload escaped ===
<h2>Results for: &lt;script&gt;alert(1)&lt;/script&gt;</h2>
=== A15 Security headers (curl -I /health) ===
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';frame-ancestors 'self';img-src 'self' data:;object-src 'none';script-src 'self';script-src-attr 'none';style-src 'self' https: 'unsafe-inline';upgrade-insecure-requests
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Origin-Agent-Cluster: ?1
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=15552000; includeSubDomains
X-Content-Type-Options: nosniff
X-DNS-Prefetch-Control: off
X-Download-Options: noopen
X-Frame-Options: SAMEORIGIN
X-Permitted-Cross-Domain-Policies: none
X-XSS-Protection: 0
Vary: Origin
Content-Type: application/json; charset=utf-8
Content-Length: 39
ETag: W/"27-5Lv4A70/4CVfgLL4ZV+Wlb/d0e0"
Date: Wed, 09 Dec 2026 10:26:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5

=== A16 CORS allowed origin ===
Access-Control-Allow-Origin: http://localhost:5173
=== A17 CORS disallowed origin (no ACAO header expected) ===
(no Access-Control-Allow-Origin header returned)
```

## Phase B — Task 1: token expiry and re-login

Verified: a fresh token opens `/api/protected` (200); an expired token is
rejected with `401 { "success": false, "error": "Invalid or expired token" }`
— shown twice: with an already-expired token minted under the app's own
secret, and in real time with a 3-second token that works immediately and is
rejected after 4 seconds (the same `jwt.verify` expiry path the app's 2-minute
tokens take); logging in again issues a fresh token that works (200).

```
=== B1 Login -> fresh token, protected route works ===
{"success":true,"data":{"message":"Hello admin","user":{"id":1,"username":"admin","role":"admin","iat":1796812022,"exp":1796812142}}} [HTTP 200]
=== B2 Expired token rejected 401 (Task 1) ===
(An already-expired token is minted with the app's own secret and a past expiry — the same state a real token reaches 2 minutes after login; jwt.verify fails on exp either way.)
{"success":false,"error":"Invalid or expired token"} [HTTP 401]
=== B3 Real-time expiry: 3-second token minted the same way the app mints 2m tokens ===
-- immediately:
{"success":true,"data":{"message":"Hello admin","user":{"id":1,"username":"admin","role":"admin","iat":1796812023,"exp":1796812026}}} [HTTP 200]
-- after 4 seconds (expired):
{"success":false,"error":"Invalid or expired token"} [HTTP 401]
=== B4 Re-login issues a fresh, working token (Task 1 re-login flow) ===
{"success":true,"data":{"message":"Hello admin","user":{"id":1,"username":"admin","role":"admin","iat":1796812027,"exp":1796812147}}} [HTTP 200]
```

## Phase C — Activity 2: rate limiting on the login route

Verified: login attempts 1–5 return 401 (wrong password), and the 6th attempt
within the 10-minute window returns
`429 { "success": false, "error": "Too many login attempts, try again later." }`.

```
=== C1 Rate limiting on /api/auth/login: attempts 1-6 (max 5 per 10 min) ===
attempt 1: {"success":false,"error":"Invalid credentials"} [HTTP 401]
attempt 2: {"success":false,"error":"Invalid credentials"} [HTTP 401]
attempt 3: {"success":false,"error":"Invalid credentials"} [HTTP 401]
attempt 4: {"success":false,"error":"Invalid credentials"} [HTTP 401]
attempt 5: {"success":false,"error":"Invalid credentials"} [HTTP 401]
attempt 6: {"success":false,"error":"Too many login attempts, try again later."} [HTTP 429]
```
