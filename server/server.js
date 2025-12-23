import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "crud",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
    console.error("❌ Database connection failed:", err.message);
    } else {
    console.log("✅ Database connected");
    connection.release();
    }
});

app.get("/", (req, res) => {
    res.json({ message: "API is running" });
});

app.get("/student", (req, res) => {
    const sql = "SELECT * FROM student";

    db.query(sql, (err, results) => {
    if (err) {
        console.error("❌ Query error:", err);
        return res.status(500).json({ error: "Database error" });
    }

    res.json(results);
    });
});

const PORT = process.env.PORT || 8800;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});