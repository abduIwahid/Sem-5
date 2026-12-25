// Q2: Session based authentication middleware.
// isAuthenticated protects customer routes; isAdmin restricts
// book management routes to administrators only.
function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.status(401).json({ success: false, message: 'Please log in first' });
}

function isAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ success: false, message: 'Admin access only' });
}

module.exports = { isAuthenticated, isAdmin };
