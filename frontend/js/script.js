/*
  This file provides minimal client-side form validation and UI behavior for
  the login and signup pages.
  - validates user input on both forms
  - shows inline validation errors
  - toggles password visibility
  - sends login/signup requests to the backend
*/

const API_BASE_URL = "http://localhost:3000";

// Simple email format check for the login / signup forms.
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Mark the input group as invalid and display the error message.
function setError(input, message) {
    const group = input.closest('.form-group');
    const errorElement = group?.querySelector('.error-message');

    if (group) {
        group.classList.add('error');
    }

    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.toggle('show', Boolean(message));
    }
}

// Remove any validation error styling for the input group.
function clearError(input) {
    const group = input.closest('.form-group');
    const errorElement = group?.querySelector('.error-message');

    if (group) {
        group.classList.remove('error');
    }

    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Validate a single input based on its name attribute.
function validateInput(input, values) {
    const value = input.value.trim();
    const name = input.name;

    if (name === 'fullName') {
        if (!value) return 'Full name is required';
        if (value.length < 2) return 'Enter your full name';
        return '';
    }

    if (name === 'email') {
        if (!value) return 'Email is required';
        if (!isValidEmail(value)) return 'Enter a valid email address';
        return '';
    }

    if (name === 'password') {
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return '';
    }

    if (name === 'confirmPassword') {
        if (!value) return 'Confirm your password';
        if (value !== values.password) return 'Passwords do not match';
        return '';
    }

    return '';
}

// Read all form field values into a plain object.
function getFormValues(form) {
    const data = new FormData(form);
    return Object.fromEntries(data.entries());
}

   // Determine whether this is a login or signup request.
async function submitFormData(formId, values) {
    const isLogin = formId === 'loginForm';
    const url = `${API_BASE_URL}/${isLogin ? 'login' : 'signup'}`;

    // Build the JSON payload for the API request.
    const body = isLogin
        ? { email: values.email, password: values.password }
        : { fullName: values.fullName, email: values.email, password: values.password };

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    // Parse the JSON response. If parsing fails, return a fallback object.
    const data = await response.json().catch(() => ({ message: 'Invalid server response' }));
    return { ok: response.ok, status: response.status, ...data };
}

 // Run when either form is submitted.
async function handleFormSubmit(event) {
   
    event.preventDefault();
    const form = event.currentTarget;
    const values = getFormValues(form);
    const inputs = Array.from(form.querySelectorAll('input'));
    let isValid = true;

    inputs.forEach((input) => {
        const error = validateInput(input, values);

        if (error) {
            setError(input, error);
            isValid = false;
        } else {
            clearError(input);
        }
    });

    // Stop submission if any field is invalid.
    if (!isValid) {
        return;
    }

    const submitButton = form.querySelector('.login-btn');
    if (submitButton) {
        submitButton.classList.add('loading');
    }

    // Send the validated form values to the backend.
    try {
        const result = await submitFormData(form.id, values);
        const passwordInput = form.querySelector('input[name="password"]');

        // If login is successful, move to the dashboard page.
        if (form.id === 'loginForm') {
            if (result.ok) {
                // Store user data in localStorage for dashboard personalization
                if (result.fullName) {
                    localStorage.setItem('fullName', result.fullName);
                }
                localStorage.setItem('email', values.email);
                window.location.href = 'dashboard.html';
                return;
            }

            // If login fails, show the error on the password field.
            if (passwordInput) {
                setError(passwordInput, result.message || 'Login failed');
            }
            return;
        }

        // Signup path: show a success toast and then redirect back to login.
        if (result.ok) {
            // Store the user's full name in localStorage for dashboard personalization
            localStorage.setItem('fullName', values.fullName);
            showToast('Your account has been created successfully!');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            return;
        }

        // If signup fails, show the backend message in the toast.
        showToast(result.message || 'Signup failed', 'error');
    } catch (error) {
        // Network or fetch error occurred.
        showToast('Unable to reach the authentication server.', 'error');
    } finally {
        if (submitButton) {
            submitButton.classList.remove('loading');
        }
    }
}

// Display toast notifications with optional type styling (success/error)
function showToast(message, type = 'success', duration = 3000) {
    const toast = document.getElementById('signupToast');
    if (!toast) return;

    toast.textContent = message;
    
    // Remove previous type classes and add new one
    toast.classList.remove('error');
    if (type === 'error') {
        toast.classList.add('error');
    }
    
    toast.classList.add('show');

    clearTimeout(toast.hideTimer);
    toast.hideTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Toggle password visibility on click of the eye button.
function initPasswordToggles() {
    document.querySelectorAll('.password-toggle').forEach((button) => {
        button.addEventListener('click', () => {
            const wrapper = button.closest('.input-wrapper');
            const input = wrapper?.querySelector('input[type="password"], input[type="text"]');
            if (!input) return;

            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            button.querySelector('.toggle-icon')?.classList.toggle('show-password', isPassword);
        });
    });
}

// Initialize behaviors after the DOM is ready.
document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();

    document.querySelectorAll('form').forEach((form) => {
        form.addEventListener('submit', handleFormSubmit);

        form.querySelectorAll('input').forEach((input) => {
            input.addEventListener('input', () => {
                const values = getFormValues(form);
                const error = validateInput(input, values);
                if (error) {
                    setError(input, error);
                } else {
                    clearError(input);
                }
            });
        });
    });
});
