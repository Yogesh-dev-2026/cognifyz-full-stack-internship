
const API_URL = "/api/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const refreshBtn = document.getElementById("refreshBtn");

// Display messages
function showMessage(text, type) {
    message.innerHTML = `
        <div class="alert alert-${type}">
            ${text}
        </div>
    `;
}

// Fetch and display students
async function loadStudents() {
    studentList.innerHTML = "<p>Loading students...</p>";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch students.");
        }

        const students = await response.json();

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerHTML =
                "<p class='text-muted'>No student records found.</p>";
            return;
        }

        students.forEach(student => {
            const card = document.createElement("div");
            card.className = "student-card";

            const info = document.createElement("div");
            info.className = "student-info";

            const name = document.createElement("h5");
            name.textContent = student.name;

            const email = document.createElement("p");
            email.textContent = student.email;

            info.append(name, email);

            const actions = document.createElement("div");
            actions.className = "student-actions";

            const editBtn = document.createElement("button");
            editBtn.className = "btn btn-warning btn-sm";
            editBtn.textContent = "Edit";
            editBtn.addEventListener("click", () => editStudent(student));

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "btn btn-danger btn-sm";
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => deleteStudent(student.id));

            actions.append(editBtn, deleteBtn);
            card.append(info, actions);

            studentList.appendChild(card);
        });

    } catch (error) {
        studentList.innerHTML =
            "<p class='text-danger'>Failed to load students.</p>";
        console.error(error);
    }
}

// Add a student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        showMessage("Please enter both name and email.", "danger");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add student.");
        }

        showMessage(result.message, "success");
        studentForm.reset();
        loadStudents();

    } catch (error) {
        showMessage(error.message, "danger");
    }
});

// Edit a student
async function editStudent(student) {
    const newName = prompt("Enter updated student name:", student.name);

    if (newName === null) return;

    const newEmail = prompt("Enter updated email:", student.email);

    if (newEmail === null) return;

    if (!newName.trim() || !newEmail.trim()) {
        showMessage("Name and email cannot be empty.", "danger");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${student.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: newName.trim(),
                email: newEmail.trim()
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to update student.");
        }

        showMessage(result.message, "success");
        loadStudents();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Delete a student
async function deleteStudent(id) {
    const confirmed = confirm("Are you sure you want to delete this student?");

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete student.");
        }

        showMessage(result.message, "success");
        loadStudents();

    } catch (error) {
        showMessage(error.message, "danger");
    }
}

// Refresh student records
refreshBtn.addEventListener("click", loadStudents);

// Load students when page opens
loadStudents();
