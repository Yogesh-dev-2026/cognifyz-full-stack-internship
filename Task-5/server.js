
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3005;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
    { id: 1, name: "Rahul Kumar", email: "rahul@gmail.com" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com" }
];

let nextId = 3;

// GET: Fetch all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// POST: Add student
app.post("/api/students", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required." });
    }

    const newStudent = { id: nextId++, name, email };
    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// PUT: Update student
app.put("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    const student = students.find(item => item.id === id);

    if (!student) {
        return res.status(404).json({ message: "Student not found." });
    }

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required." });
    }

    student.name = name;
    student.email = email;

    res.json({ message: "Student updated successfully!", student });
});

// DELETE: Remove student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const exists = students.some(item => item.id === id);

    if (!exists) {
        return res.status(404).json({ message: "Student not found." });
    }

    students = students.filter(item => item.id !== id);

    res.json({ message: "Student deleted successfully!" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
