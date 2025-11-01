const sqlite3 = require("sqlite3").verbose();

// Connect to your database
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) console.error(err.message);
  else console.log("✅ Connected to SQLite database.");
});

// Query all users
db.all("SELECT * FROM users", [], (err, rows) => {
  if (err) throw err;

  console.log("📋 Users in database:");
  rows.forEach((row) => {
    console.log(`ID: ${row.id}, Name: ${row.name}, Email: ${row.email}, Password: ${row.password}`);
  });

  db.close();
});
