const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

app.use(express.json());

const db = mysql.createPool({
  host: "database",
  user: "appuser",
  password: process.env.DB_PASSWORD,
  database: "studentdb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  allowPublicKeyRetrieval: true
});

app.get("/api/students", async (req, res) => {
  try {
    const [students] = await db.query(
      "SELECT * FROM students"
    );
    res.json(students);
  } catch (error) {
  console.error("MYSQL ERROR:", error);
  res.status(500).json({ error: error.message });
 }
});

app.post("/api/students", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        error: "Name and email required"
      });
    }

    const [result] = await db.query(
      "INSERT INTO students (name, email) VALUES (?, ?)",
      [name, email]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      email
    });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Backend running on port 5000");
});
