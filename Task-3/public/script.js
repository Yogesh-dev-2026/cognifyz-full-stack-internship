
// Wait until the webpage is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Get the registration form
    const form = document.querySelector("form");

    // Check whether the form exists
    if (form) {
        form.addEventListener("submit", (event) => {

            const fullName = document.getElementById("fullName").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const age = Number(document.getElementById("age").value);

            // Validate full name
            if (fullName.length < 3) {
                alert("Name must contain at least 3 characters.");
                event.preventDefault();
                return;
            }

            // Validate phone number
            if (!/^\d{10}$/.test(phone)) {
                alert("Please enter a valid 10-digit phone number.");
                event.preventDefault();
                return;
            }

            // Validate age
            if (age < 18 || age > 60 || !Number.isInteger(age)) {
                alert("Age must be between 18 and 60.");
                event.preventDefault();
                return;
            }

        });
    }

});
