import express from "express";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

// Database health check
app.get("/health/db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS time");
    res.json({
      message: "Database connected successfully",
      time: result.rows[0].time,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// Get all students (optional ?search= and ?department= filters)
app.get("/students", async (req, res) => {
  const { search = "", department = "" } = req.query;
  try {
    const result = await pool.query(
      `SELECT * FROM students
       WHERE (full_name ILIKE $1 OR registration_no ILIKE $1 OR email ILIKE $1)
         AND ($2 = '' OR department = $2)
       ORDER BY full_name ASC`,
      [`%${search}%`, department]
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch students",
      error: error.message,
    });
  }
});

// Add a new student
app.post("/students", async (req, res) => {
  const { full_name, registration_no, department, semester, email, contact } =
    req.body;
  try {
    const result = await pool.query(
      "INSERT INTO students (full_name, registration_no, department, semester, email, contact) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [full_name, registration_no, department, semester, email, contact]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to add student",
      error: error.message,
    });
  }
});

// Delete a student
app.delete("/students/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM students WHERE student_id = $1 RETURNING *",
      [req.params.id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to delete student",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
