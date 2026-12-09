
const express = require("express");

const app = express();
const PORT = 3003;

// Set EJS as the template engine
app.set("view engine", "ejs");

// Read form data
app.use(express.urlencoded({ extended: true }));

// Serve CSS and JavaScript files
app.use(express.static("public"));

// Display registration page
app.get("/", (req, res) => {
    res.render("index");
});

// Start server
app.listen(PORT, () => {
    console.log(`Task-3 server running at http://localhost:${PORT}`);
});
