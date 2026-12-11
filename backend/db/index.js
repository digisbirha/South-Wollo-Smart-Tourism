@'
import express from "express";
import cors from "cors";
import { pool } from "./db/pool.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/v1/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    console.error("Health check DB error:", err.message);
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  const message =
    status < 500 ? err.message : "An unexpected error occurred. Please try again later.";
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
'@ | Set-Content -Path .\index.js -Encoding UTF8