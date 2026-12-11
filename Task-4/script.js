
// Store registered students temporarily
const students = [];

// Get HTML elements
const registrationForm = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

// ======================================
// 1. CLIENT-SIDE ROUTING
// ======================================

function navigateToPage() {
    const page = window.location.hash || "#home";

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.add("d-none");
    });

    const selectedSection = document.querySelector(page);

    if (selectedSection) {
        selectedSection.classList.remove("d-none");
    } else {
        document.querySelector("#home").classList.remove("d-none");
    }
}

window.addEventListener("hashchange", navigateToPage);

navigateToPage();


// ======================================
// 2. PASSWORD STRENGTH CHECKER
// ======================================

const passwordInput = document.getElementById("password");
const passwordStrength = document.getElementById("passwordStrength");
const strengthText = document.getElementById("strengthText");

passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
        { width: "0%", text: "Not entered", color: "" },
        { width: "20%", text: "Very Weak", color: "bg-danger" },
        { width: "40%", text: "Weak", color: "bg-danger" },
        { width: "60%", text: "Medium", color: "bg-warning" },
        { width: "80%", text: "Strong", color: "bg-info" },
        { width: "100%", text: "Very Strong", color: "bg-success" }
    ];

    passwordStrength.style.width = levels[score].width;
    passwordStrength.className = "progress-bar " + levels[score].color;

    strengthText.textContent =
        "Password strength: " + levels[score].text;
});


// ======================================
// 3. FORM VALIDATION
// ======================================

function showError(input, errorMessage) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    const feedback = input.parentElement.querySelector(".invalid-feedback");

    if (feedback) {
        feedback.textContent = errorMessage;
    }
}

function showValid(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
}

function validateForm() {
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let isValid = true;

    // Validate name
    if (fullName.value.trim().length < 3) {
        showError(fullName, "Name must contain at least 3 characters.");
        isValid = false;
    } else {
        showValid(fullName);
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        showError(email, "Please enter a valid email address.");
        isValid = false;
    } else {
        showValid(email);
    }

    // Validate password
    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!strongPassword.test(password.value)) {
        showError(
            password,
            "Use 8+ characters with uppercase, lowercase, number and special character."
        );
        isValid = false;
    } else {
        showValid(password);
    }

    // Confirm password
    if (confirmPassword.value !== password.value ||
        confirmPassword.value === "") {
        showError(confirmPassword, "Passwords do not match.");
        isValid = false;
    } else {
        showValid(confirmPassword);
    }

    return isValid;
}


// ======================================
// 4. DYNAMIC FORM SUBMISSION
// ======================================

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    message.innerHTML = "";

    if (!validateForm()) {
        message.innerHTML = `
            <div class="alert alert-danger">
                Please correct the highlighted errors.
            </div>
        `;
        return;
    }

    const student = {
        id: Date.now(),
        name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    students.push(student);

    message.innerHTML = `
        <div class="alert alert-success">
            Registration completed successfully!
        </div>
    `;

    registrationForm.reset();

    registrationForm.querySelectorAll(".form-control").forEach(input => {
        input.classList.remove("is-valid", "is-invalid");
    });

    passwordStrength.style.width = "0%";
    passwordStrength.className = "progress-bar";
    strengthText.textContent = "Password strength: Not entered";

    displayStudents();

    // Navigate to students page
    window.location.hash = "#students";
});


// ======================================
// 5. DYNAMIC DOM MANIPULATION
// ======================================

function displayStudents() {
    studentList.innerHTML = "";

    if (students.length === 0) {
        studentList.innerHTML = `
            <p class="text-center text-muted">
                No students registered yet.
            </p>
        `;
        return;
    }

    students.forEach(student => {
        const card = document.createElement("div");

        card.className = "col-md-6";

        const details = document.createElement("div");
        details.className = "student-card";

        const name = document.createElement("h5");
        name.textContent = student.name;

        const email = document.createElement("p");
        email.textContent = student.email;

        const removeButton = document.createElement("button");
        removeButton.className = "btn btn-danger btn-sm";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            removeStudent(student.id);
        });

        details.append(name, email, removeButton);
        card.appendChild(details);
        studentList.appendChild(card);
    });
}


// ======================================
// 6. REMOVE STUDENT
// ======================================

function removeStudent(id) {
    const index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        students.splice(index, 1);
        displayStudents();
    }
}
