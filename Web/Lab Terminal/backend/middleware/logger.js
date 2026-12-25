// Q1(6): Middleware to log the HTTP method and requested URL.
function logger(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
}

module.exports = logger;
