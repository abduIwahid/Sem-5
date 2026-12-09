// Entry alias: the application is defined in index.js (see the versioning
// comment block there). `node server.js` and `node index.js` are equivalent.
const app = require('./index');

const PORT = process.env.PORT || 3012;
app.listen(PORT, () => console.log(`Lab 12 API listening on http://localhost:${PORT}`));
