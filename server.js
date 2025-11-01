const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Connect to SQLite Database
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) console.error(err.message);
  else console.log("✅ Connected to SQLite database.");
});

// Create 'users' table if not exists
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
)`);

// SIGNUP route
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  db.run(
    `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
    [name, email, password],
    (err) => {
      if (err) {
        console.error(err.message);
        res.json({ message: "Email already exists or an error occurred." });
      } else {
        res.json({ message: "Signup successful! You can now login." });
      }
    }
  );
});

// LOGIN route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ? AND password = ?`,
    [email, password],
    (err, row) => {
      if (row) {
        res.json({ message: "Login successful!" });
      } else {
        res.json({ message: "Invalid email or password." });
      }
    }
  );
});

// Get user by email (for dashboard)
app.get("/getUser", (req, res) => {
  const email = req.query.email;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, row) => {
    if (err) res.json({ name: "User" });
    else res.json({ name: row ? row.name : "User" });
  });
});

// Get total users count
app.get("/getAllUsers", (req, res) => {
  db.get("SELECT COUNT(*) as count FROM users", [], (err, row) => {
    if (err) res.json({ count: 0 });
    else res.json({ count: row.count });
  });
});

// Update password route
app.post("/updatePassword", (req, res) => {
  const { email, password } = req.body;
  db.run("UPDATE users SET password = ? WHERE email = ?", [password, email], function(err){
    if(err) res.json({ message: "Error updating password." });
    else res.json({ message: "Password updated successfully!" });
  });
});


// Start the server
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
