
const express = require("express");

const app = express();
const PORT = 3002;

// Store submitted data temporarily in server memory
const submissions = [];

// Set EJS as the view engine
app.set("view engine", "ejs");

// Read form data submitted by users
app.use(express.urlencoded({ extended: true }));

// Serve CSS and JavaScript files
app.use(express.static("public"));

// Display the registration form
app.get("/", (req, res) => {
    res.render("index", {
        errors: [],
        success: false
    });
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { fullName, email, phone, age } = req.body;

    const errors = [];

    // Server-side validation
    if (!fullName || fullName.trim().length < 3) {
        errors.push("Name must contain at least 3 characters.");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (!phone || !/^\d{10}$/.test(phone)) {
        errors.push("Phone number must contain exactly 10 digits.");
    }

    if (!age || Number(age) < 18 || Number(age) > 60) {
        errors.push("Age must be between 18 and 60.");
    }

    // If validation fails, show errors
    if (errors.length > 0) {
        return res.status(400).render("index", {
            errors,
            success: false
        });
    }

    // Store valid form data temporarily
    submissions.push({
        fullName: fullName.trim(),
        email,
        phone,
        age
    });

    res.render("index", {
        errors: [],
        success: true
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

