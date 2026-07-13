// One-off utility: creates an admin_users row with a securely hashed password.
// This is NOT mounted as a route - it's a script you run manually from the terminal.
//
// Usage:
//   node server/seedAdmin.js <username> <password>
//
// Example:
//   node server/seedAdmin.js admin SuperSecretPassword123

require('dotenv').config();
const bcrypt = require('bcrypt');
const supabase = require('./database.js');

async function main() {
  const [, , username, password] = process.argv;

  if (!username || !password) {
    console.error('Usage: node server/seedAdmin.js <username> <password>');
    process.exit(1);
  }

  const password_hash = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from('admin_users')
    .insert([{ username, password_hash }])
    .select();

  if (error) {
    console.error('Error creating admin user:', error.message);
    process.exit(1);
  }

  console.log(`Admin user "${data[0].username}" created successfully.`);
  process.exit(0);
}

main();