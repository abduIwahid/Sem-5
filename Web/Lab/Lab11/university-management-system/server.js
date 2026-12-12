import express from "express";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});