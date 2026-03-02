// controllers/authController.js
const db = require("../config/db");
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  const query = "SELECT * FROM users WHERE username = ?";
  db.query(query, [username], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", err });
    if (results.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = results[0];

    // ✅ TEMPORARY: compare plain-text password
    if (password !== user.password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // create JWT token
    const token = jwt.sign(
      { id: user.ser_id, role: user.role },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role, username: user.username });
  });
};