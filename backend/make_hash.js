// make_hash.js
const bcrypt = require('bcrypt');
const pw = process.argv[2] || 'NewAdminP@ssw0rd!';
bcrypt.hash(pw, 10)
  .then(h => console.log(h))
  .catch(e => { console.error(e); process.exit(1); });
