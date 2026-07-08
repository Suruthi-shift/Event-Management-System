// assets/js/validation.js
// Client-side Javascript form validations for Smart Event Management System

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Participant Registration Form Validation
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", function(event) {
            let isValid = true;
            clearErrors();

            // Name Validation
            const nameInput = document.getElementById("name");
            if (nameInput && nameInput.value.trim() === "") {
                showError(nameInput, "Full Name is required.");
                isValid = false;
            }

            // Email Validation
            const emailInput = document.getElementById("email");
            if (emailInput) {
                const emailVal = emailInput.value.trim();
                if (emailVal === "") {
                    showError(emailInput, "Email address is required.");
                    isValid = false;
                } else if (!validateEmail(emailVal)) {
                    showError(emailInput, "Please enter a valid email address (e.g. name@domain.com).");
                    isValid = false;
                }
            }

            // Phone Validation
            const phoneInput = document.getElementById("phone");
            if (phoneInput) {
                const phoneVal = phoneInput.value.trim();
                if (phoneVal === "") {
                    showError(phoneInput, "Phone number is required.");
                    isValid = false;
                } else if (!validatePhone(phoneVal)) {
                    showError(phoneInput, "Please enter a valid 10-digit phone number.");
                    isValid = false;
                }
            }

            // College, Department, Year, Gender validation
            const collegeInput = document.getElementById("college");
            if (collegeInput && collegeInput.value.trim() === "") {
                showError(collegeInput, "College Name is required.");
                isValid = false;
            }

            const deptInput = document.getElementById("department");
            if (deptInput && deptInput.value.trim() === "") {
                showError(deptInput, "Department name is required.");
                isValid = false;
            }

            const yearInput = document.getElementById("year");
            if (yearInput && yearInput.value === "") {
                showError(yearInput, "Please select your academic year.");
                isValid = false;
            }

            const genderInput = document.getElementById("gender");
            if (genderInput && genderInput.value === "") {
                showError(genderInput, "Please select your gender.");
                isValid = false;
            }

            const eventSelect = document.getElementById("registered_event");
            if (eventSelect && eventSelect.value === "") {
                showError(eventSelect, "Please select an event to register for.");
                isValid = false;
            }

            if (!isValid) {
                event.preventDefault(); // Stop submission
            }
        });
    }

    // 2. Admin Login Form Validation
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            let isValid = true;
            clearErrors();

            const emailInput = document.getElementById("email");
            if (emailInput) {
                const emailVal = emailInput.value.trim();
                if (emailVal === "") {
                    showError(emailInput, "Admin Email is required.");
                    isValid = false;
                } else if (!validateEmail(emailVal)) {
                    showError(emailInput, "Please enter a valid email format.");
                    isValid = false;
                }
            }

            const passwordInput = document.getElementById("password");
            if (passwordInput && passwordInput.value.trim() === "") {
                showError(passwordInput, "Password is required.");
                isValid = false;
            }

            if (!isValid) {
                event.preventDefault();
            }
        });
    }

    // 3. Create/Edit Event Form Validation
    const eventForm = document.getElementById("eventForm");
    if (eventForm) {
        eventForm.addEventListener("submit", function(event) {
            let isValid = true;
            clearErrors();

            const nameInput = document.getElementById("name");
            if (nameInput && nameInput.value.trim() === "") {
                showError(nameInput, "Event Name is required.");
                isValid = false;
            }

            const categoryInput = document.getElementById("category");
            if (categoryInput && categoryInput.value === "") {
                showError(categoryInput, "Please select a category.");
                isValid = false;
            }

            const descInput = document.getElementById("description");
            if (descInput && descInput.value.trim() === "") {
                showError(descInput, "Event Description is required.");
                isValid = false;
            }

            const venueInput = document.getElementById("venue");
            if (venueInput && venueInput.value.trim() === "") {
                showError(venueInput, "Venue is required.");
                isValid = false;
            }

            const organizerInput = document.getElementById("organizer");
            if (organizerInput && organizerInput.value.trim() === "") {
                showError(organizerInput, "Organizer Name is required.");
                isValid = false;
            }

            const dateInput = document.getElementById("event_date");
            const deadlineInput = document.getElementById("registration_deadline");
            
            if (dateInput && dateInput.value === "") {
                showError(dateInput, "Event Date is required.");
                isValid = false;
            }

            if (deadlineInput && deadlineInput.value === "") {
                showError(deadlineInput, "Registration Deadline is required.");
                isValid = false;
            }

            // Ensure registration deadline is BEFORE or equal to the event date
            if (dateInput && deadlineInput && dateInput.value !== "" && deadlineInput.value !== "") {
                const eventDate = new Date(dateInput.value);
                const deadlineDate = new Date(deadlineInput.value);
                if (deadlineDate > eventDate) {
                    showError(deadlineInput, "Registration deadline must be on or before the Event Date.");
                    isValid = false;
                }
            }

            const maxPartInput = document.getElementById("max_participants");
            if (maxPartInput) {
                const maxVal = parseInt(maxPartInput.value);
                if (isNaN(maxVal) || maxVal <= 0) {
                    showError(maxPartInput, "Maximum participants must be a positive integer.");
                    isValid = false;
                }
            }

            const startTime = document.getElementById("start_time");
            const endTime = document.getElementById("end_time");
            if (startTime && endTime && startTime.value !== "" && endTime.value !== "") {
                if (startTime.value >= endTime.value) {
                    showError(endTime, "End Time must be strictly after the Start Time.");
                    isValid = false;
                }
            }

            if (!isValid) {
                event.preventDefault();
            }
        });
    }

    // Helper functions
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        // Matches standard 10 digit formats (e.g., 9876543210 or formatted)
        const digits = phone.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
    }

    function showError(inputElement, message) {
        inputElement.classList.add("is-invalid");
        inputElement.style.borderColor = "var(--error)";
        
        // Create error display message
        const errorDiv = document.createElement("div");
        errorDiv.className = "validation-error-msg";
        errorDiv.style.color = "var(--error)";
        errorDiv.style.fontSize = "0.8rem";
        errorDiv.style.marginTop = "0.25rem";
        errorDiv.style.fontWeight = "600";
        errorDiv.innerText = message;
        
        inputElement.parentNode.appendChild(errorDiv);
    }

    function clearErrors() {
        const errors = document.querySelectorAll(".validation-error-msg");
        errors.forEach(function(error) {
            error.remove();
        });

        const inputs = document.querySelectorAll(".form-control");
        inputs.forEach(function(input) {
            input.classList.remove("is-invalid");
            input.style.borderColor = "";
        });
    }
});
