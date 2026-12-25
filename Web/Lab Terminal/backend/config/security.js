// ============================================================
// SECURITY SETTINGS (Q7) — change limits from this ONE place.
//
// Login rate limit: maximum MAX_LOGIN_ATTEMPTS failed login
// attempts within LOGIN_WINDOW_MINUTES minutes, after that the
// login route replies 429 and the user must wait / retry later.
// To INCREASE the maximum limit, just raise MAX_LOGIN_ATTEMPTS
// below (for example from 5 to 10) and restart the backend.
// ============================================================
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MINUTES = 10;

module.exports = { MAX_LOGIN_ATTEMPTS, LOGIN_WINDOW_MINUTES };
