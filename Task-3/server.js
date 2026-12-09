
const express = require("express");

const app = express();
const PORT = 3003;

// Store registration data temporarily
const submissions = [];

// Set EJS as the template engine
app.set("view engine", "ejs");

// Read form data
app.use(express.urlencoded({ extended: true }));

// Serve CSS and JavaScript files
app.use(express.static("public"));

// Display registration page
app.get("/", (req, res) => {
    res.render("index", {
        errors: [],
        success: false
    });
});

// Handle registration form submission
app.post("/submit", (req, res) => {
    const { fullName, email, phone, age } = req.body;
    const errors = [];

    // Validate full name
    if (!fullName || fullName.trim().length < 3) {
        errors.push("Name must contain at least 3 characters.");
    }

    // Validate email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    // Validate phone number
    if (!phone || !/^\d{10}$/.test(phone)) {
        errors.push("Phone number must contain exactly 10 digits.");
    }

    // Validate age
    if (!age || Number(age) < 18 || Number(age) > 60) {
        errors.push("Age must be between 18 and 60.");
    }

    // Display validation errors
    if (errors.length > 0) {
        return res.status(400).render("index", {
            errors,
            success: false
        });
    }

    // Store valid registration
    submissions.push({
        fullName: fullName.trim(),
        email,
        phone,
        age
    });

    // Display success message
    res.render("index", {
        errors: [],
        success: true
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Task-3 server running at http://localhost:${PORT}`);
});
