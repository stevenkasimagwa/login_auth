require('dotenv').config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const authRoutes = require("./auth");

// Create the Express application instance.
const app = express();

// Allow requests from other origins and parse JSON body payloads.
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

db.connect(err => {
    if (err) {
        console.error("MYSQL Connection error:", err);
        process.exit(1);
    }
    console.log("MYSQL Connected");
});

// Register route handlers and pass the database connection into the auth module.
authRoutes(app, db);

// Start the web server on the configured port.
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
