const form = document.getElementById("registrationForm");

const successMessage = document.getElementById("successMessage");

const summary = document.getElementById("summary");

const resetBtn = document.getElementById("resetBtn");


// Error message elements

const errorElements = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    phone: document.getElementById("phoneError"),
    year: document.getElementById("yearError"),
    workshop: document.getElementById("workshopError"),
    terms: document.getElementById("termsError")
};


// Display error

function showError(field, message, input = null) {

    errorElements[field].textContent = message;

    if (input) {
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
    }

}


// Clear error

function clearError(field, input = null) {

    errorElements[field].textContent = "";

    if (input) {
        input.classList.remove("invalid");
        input.removeAttribute("aria-invalid");
    }

}


// Validate Name

function validateName() {

    const name = document.getElementById("name");

    if (name.value.trim() === "") {

        showError("name", "⚠ Please enter your full name.", name);

        return false;

    }

    clearError("name", name);

    return true;

}


// Validate Email

function validateEmail() {

    const email = document.getElementById("email");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {

        showError("email", "⚠ Please enter your email address.", email);

        return false;

    }

    if (!emailPattern.test(email.value.trim())) {

        showError("email", "⚠ Please enter a valid email address.", email);

        return false;

    }

    clearError("email", email);

    return true;

}


// Validate Phone

function validatePhone() {

    const phone = document.getElementById("phone");

    const phonePattern = /^[0-9]{10}$/;

    if (phone.value.trim() === "") {

        showError("phone", "⚠ Please enter your phone number.", phone);

        return false;

    }

    if (!phonePattern.test(phone.value.trim())) {

        showError("phone", "⚠ Phone number must contain exactly 10 digits.", phone);

        return false;

    }

    clearError("phone", phone);

    return true;

}


// Validate Year

function validateYear() {

    const year = document.getElementById("year");

    if (year.value === "") {

        showError("year", "⚠ Please select your year of study.", year);

        return false;

    }

    clearError("year", year);

    return true;

}


// Validate Workshop

function validateWorkshop() {

    const workshop = document.querySelector(
        'input[name="workshop"]:checked'
    );

    if (!workshop) {

        showError("workshop", "⚠ Please select a workshop.");

        return false;

    }

    clearError("workshop");

    return true;

}


// Validate Terms

function validateTerms() {

    const terms = document.getElementById("terms");

    if (!terms.checked) {

        showError("terms", "⚠ Please accept the terms and conditions.", terms);

        return false;

    }

    clearError("terms", terms);

    return true;

}


// Validate all fields

function validateForm() {

    const validations = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateYear(),
        validateWorkshop(),
        validateTerms()
    ];

    return validations.every(Boolean);

}


// Show Confirmation

function showConfirmation() {

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const year = document.getElementById("year").value;

    const workshop = document.querySelector(
        'input[name="workshop"]:checked'
    ).value;


    summary.innerHTML = `
        <p><strong>👤 Name:</strong> ${escapeHTML(name)}</p>

        <p><strong>📧 Email:</strong> ${escapeHTML(email)}</p>

        <p><strong>📱 Phone:</strong> ${escapeHTML(phone)}</p>

        <p><strong>🎓 Year:</strong> ${escapeHTML(year)}</p>

        <p><strong>💻 Workshop:</strong> ${escapeHTML(workshop)}</p>

        <p><strong>✓ Status:</strong> Registration Confirmed</p>
    `;


    form.hidden = true;

    successMessage.hidden = false;

    successMessage.focus();

}


// Escape user input before inserting into HTML

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// Submit Event

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (validateForm()) {

        showConfirmation();

    } else {

        const firstInvalid = form.querySelector(
            '[aria-invalid="true"]'
        );

        if (firstInvalid) {
            firstInvalid.focus();
        }

    }

});


// Validate fields when corrected

document.getElementById("name").addEventListener("input", validateName);

document.getElementById("email").addEventListener("input", validateEmail);

document.getElementById("phone").addEventListener("input", validatePhone);

document.getElementById("year").addEventListener("change", validateYear);

document.querySelectorAll('input[name="workshop"]').forEach(function (radio) {

    radio.addEventListener("change", validateWorkshop);

});

document.getElementById("terms").addEventListener("change", validateTerms);


// Register another participant

resetBtn.addEventListener("click", function () {

    form.reset();

    Object.keys(errorElements).forEach(function (field) {

        clearError(field);

    });

    form.querySelectorAll(".invalid").forEach(function (input) {

        input.classList.remove("invalid");

        input.removeAttribute("aria-invalid");

    });

    successMessage.hidden = true;

    form.hidden = false;

    document.getElementById("name").focus();

});