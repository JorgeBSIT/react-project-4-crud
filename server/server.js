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

app.post("/create", (req, res) => {
    const sql = "INSERT INTO student (name, course, email, phone) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.name,
        req.body.course,
        req.body.email,
        req.body.phone
    ];

    db.query(sql, values, (err, result) => {
        if(err) {
            return res.status(500).json({ error: "Error in the server." })
        }
        return res.json({ message: "Student added successfully" });
    });
});

app.get("/read/:id", (req, res) => {
    const sql = "SELECT * FROM student WHERE id = ?";

    db.query(sql, [req.params.id], (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Server error." });
        }

        if (rows.length === 0) {
            return res.status(404).json({ error: "Student not found." });
        }

        return res.json(rows[0]);
    });
});

app.put("/update/:id", (req, res) => {
    const sql = `
        UPDATE student
        SET name = ?, course = ?, email = ?, phone = ?
        WHERE id = ?
    `;

    const values = [
        req.body.name,
        req.body.course,
        req.body.email,
        req.body.phone,
        req.params.id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Update error:", err);
            return res.status(500).json({ error: "Server error" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Student not found" });
        }

        return res.json({ message: "Student updated successfully" });
    });
});

app.delete("/delete/:id", (req, res) => {
    const sql = "DELETE FROM student WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error("❌ Delete error:", err);
            return res.status(500).json({ error: "Server error" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Student not found" });
        }

        return res.json({ message: "Student deleted successfully" });
    });
});

const PORT = process.env.PORT || 8800;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});