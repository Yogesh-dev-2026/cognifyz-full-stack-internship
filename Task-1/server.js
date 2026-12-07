
const express = require("express");

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set("view engine", "ejs");

// Middleware to handle form data
app.use(express.urlencoded({ extended: true }));

// Serve static CSS files
app.use(express.static("public"));

// Home page route
app.get("/", (req, res) => {
    res.render("index");
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email, message } = req.body;

    // Check whether all fields are provided
    if (!name || !email || !message) {
        return res.status(400).send("Please fill in all fields.");
    }

    // Render the result page
    res.render("result", {
        name,
        email,
        message
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
