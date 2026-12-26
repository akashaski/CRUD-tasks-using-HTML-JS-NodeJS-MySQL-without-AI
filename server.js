const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud_task"
});

app.use((request, response, next) => {
    const startedAt = Date.now();
    console.log(`--> ${request.method} ${request.originalUrl}`);

    response.on("finish", () => {
        console.log(`<-- ${request.method} ${request.originalUrl} ${response.statusCode} (${Date.now() - startedAt}ms)`);
    });

    next();
});

app.post("/register", (request, response) => {
    const { firstname, lastname, emailId, password } = request.body;

    if (!firstname || !lastname || !emailId || !password) {
        const result = { message: "All fields are required." };
        console.log("Register response:", result);
        return response.status(400).json(result);
    }

    const insSql = "INSERT INTO users(firstname,lastname,emailId,password) VALUES(?,?,?,?)";
    db.query(insSql, [firstname, lastname, emailId, password], (error) => {
        if (error) {
            console.error("Register database error:", error);
            const result = { message: "Database error while registering user." };
            console.log("Register response:", result);
            return response.status(500).json(result);
        }

        const result = { message: "User registered successfully." };
        console.log("Register response:", result);
        response.status(201).json(result);
    });
});

db.connect((error) => {
    if (error) {
        console.error("Could not connect to MySQL:", error);
        return;
    }

    console.log("Connected to MySQL.");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
