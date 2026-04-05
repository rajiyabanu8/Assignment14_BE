const express = require('express'); // imports library
require("dotenv").config();


const app = express();
const port = process.env.PORT;

// Middleware
app.use(express.json());

// Connect DB
// Routes


// Default route
app.get("/", (req, res) => {
    res.send("Welcome to CRM-backend");
});

// Start server
app.listen(port, () => {
    console.log("Server running on port", port);
});