
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {

    // Prevent submission until validation is complete
    event.preventDefault();

    // Get values from form fields
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = Number(document.getElementById("age").value);

    // Get error message elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const ageError = document.getElementById("ageError");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    ageError.textContent = "";

    let isValid = true;

    // Validate name
    if (fullName.length < 3) {
        nameError.textContent = "Name must contain at least 3 characters.";
        isValid = false;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate phone number
    if (!/^\d{10}$/.test(phone)) {
        phoneError.textContent = "Enter exactly 10 digits.";
        isValid = false;
    }

    // Validate age
    if (!Number.isInteger(age) || age < 18 || age > 60) {
        ageError.textContent = "Age must be between 18 and 60.";
        isValid = false;
    }

    // Submit only if all validations pass
    if (isValid) {
        form.submit();
    }

});
