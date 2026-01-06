const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database
const db = new sqlite3.Database("./msg.db", (err) => {
    if (err) console.log(err);
    else console.log("Database Connected");
});

// Create table
db.run(`CREATE TABLE IF NOT EXISTS messages(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT
)`);

// Save message
app.post("/send", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: "All fields required" });
    }

    db.run(
        `INSERT INTO messages(name,email,message) VALUES(?,?,?)`,
        [name, email, message],
        (err) => {
            if (err) return res.status(500).json({ error: "DB Error" });

            res.json({ success: true });
        }
    );
});

// Fetch all messages
app.get("/messages", (req, res) => {
    db.all("SELECT * FROM messages", [], (err, rows) => {
        if (err) return res.status(500).json({ error: "Fetch failed" });

        res.json(rows);
    });
});

// Run server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on PORT " + PORT);
});

