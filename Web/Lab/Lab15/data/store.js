// In-memory user store (stands in for the Lab 11/12 MongoDB users collection).
// Passwords are stored ONLY as bcrypt hashes — never plaintext (Activity 1).
const bcrypt = require('bcryptjs');

let nextUserId = 2;

const users = [
  // Demo user documented in README: admin / admin12345 (8+ chars per Activity 1 rule)
  { id: 1, username: 'admin', password: bcrypt.hashSync('admin12345', 10), role: 'admin' },
];

module.exports = { users, allocUserId: () => nextUserId++ };
