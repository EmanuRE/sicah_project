const bcrypt = require('bcryptjs');

function hashear(password) {
  return bcrypt.hash(password, 10);
}

function comparar(password, hash) {
  return bcrypt.compare(password, hash);
}

module.exports = { hashear, comparar };
