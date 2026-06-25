document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    const phoneInput = document.getElementById("Guestnumber");
    const captchaPreview = document.getElementById("captcha-preview");
    const captchaInput = document.getElementById("captcha-input");
    const refreshBtn = document.getElementById("captcha-refresh-btn");
    const alertContainer = document.getElementById("alertContainer");
    const submitBtn = loginForm.querySelector("button[type='submit']");

    let currentCaptcha = "";

    // ---------- Captcha ----------
    function generateCaptcha() {
        const characters =
            "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

        currentCaptcha = "";

        for (let i = 0; i < 6; i++) {
            currentCaptcha += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }

        captchaPreview.textContent = currentCaptcha;
    }

    refreshBtn.addEventListener("click", () => {
        refreshBtn.classList.add("spin-animation");

        setTimeout(() => {
            refreshBtn.classList.remove("spin-animation");
        }, 600);

        generateCaptcha();
        captchaInput.value = "";
        clearFieldError(captchaInput);
        captchaInput.focus();
    });

    // ---------- Alert helpers ----------
    function showAlert(message, type) {
        alertContainer.className = `alert py-2 px-3 mb-3 small alert-${type} d-flex align-items-center gap-2`;
        const icon = type === "success" ? "bi-check-circle-fill"
            : type === "warning" ? "bi-exclamation-triangle-fill"
            : "bi-x-circle-fill";
        alertContainer.innerHTML = `<i class="bi ${icon}"></i><span>${message}</span>`;
        alertContainer.classList.remove("d-none");
    }

    function hideAlert() {
        alertContainer.classList.add("d-none");
        alertContainer.innerHTML = "";
    }

    // ---------- Field-level error helpers ----------
    function setFieldError(input, message) {
        const group = input.closest(".input-group") || input.closest(".captcha-section");
        input.classList.add("is-invalid");
        if (group) group.classList.add("border", "border-danger", "rounded-2");

        let feedback = group?.parentElement.querySelector(".field-error");
        if (!feedback) {
            feedback = document.createElement("div");
            feedback.className = "field-error text-danger small mt-1";
            group.insertAdjacentElement("afterend", feedback);
        }
        feedback.textContent = message;
    }

    function clearFieldError(input) {
        const group = input.closest(".input-group") || input.closest(".captcha-section");
        input.classList.remove("is-invalid");
        if (group) group.classList.remove("border", "border-danger", "rounded-2");

        const feedback = group?.parentElement.querySelector(".field-error");
        if (feedback) feedback.remove();
    }

    function clearAllErrors() {
        clearFieldError(phoneInput);
        clearFieldError(captchaInput);
        hideAlert();
    }

    // Clear individual field errors as the user types/corrects them
    phoneInput.addEventListener("input", () => {
        // Keep only digits, cap at 10 characters as they type
        phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
        if (phoneInput.classList.contains("is-invalid")) clearFieldError(phoneInput);
    });

    captchaInput.addEventListener("input", () => {
        if (captchaInput.classList.contains("is-invalid")) clearFieldError(captchaInput);
    });

    // ---------- Validation ----------
    function isValidPhone(value) {
        // Exactly 10 digits, and shouldn't start with 0 or 1 (standard mobile number rule)
        return /^[2-9][0-9]{9}$/.test(value);
    }

    // ---------- Form Submit ----------
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        clearAllErrors();

        const phoneNumber = phoneInput.value.trim();
        const enteredCaptcha = captchaInput.value.trim();

        let hasError = false;

        // Phone Number Validation
        if (phoneNumber === "") {
            setFieldError(phoneInput, "Phone number is required.");
            hasError = true;
        } else if (!isValidPhone(phoneNumber)) {
            setFieldError(phoneInput, "Enter a valid 10-digit mobile number.");
            hasError = true;
        }

        // Captcha Validation
        if (enteredCaptcha === "") {
            setFieldError(captchaInput, "Please enter the captcha code.");
            hasError = true;
        } else if (enteredCaptcha.toUpperCase() !== currentCaptcha.toUpperCase()) {
            setFieldError(captchaInput, "Captcha does not match.");
            hasError = true;
        }

        if (hasError) {
            showAlert("Please fix the highlighted fields below.", "warning");
            // Focus the first invalid field for accessibility
            const firstInvalid = loginForm.querySelector(".is-invalid");
            if (firstInvalid) firstInvalid.focus();

            // Regenerate captcha only if it was wrong (not just empty), to discourage brute force
            if (enteredCaptcha !== "" && enteredCaptcha.toUpperCase() !== currentCaptcha.toUpperCase()) {
                generateCaptcha();
                captchaInput.value = "";
            }
            return;
        }

        // ---------- Success ----------
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Signing in...`;

        showAlert("Login successful! Redirecting...", "success");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });

    // Generate Captcha on Page Load
    generateCaptcha();

});