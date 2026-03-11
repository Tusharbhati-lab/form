// DOM Elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const submissionsList = document.getElementById('submissionsList');

// Validation State
const validationState = {
    name: false,
    email: false,
    phone: false,
    password: false
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSubmissions();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Real-time validation on input
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    passwordInput.addEventListener('input', validatePassword);
    
    // Password toggle
    togglePasswordBtn.addEventListener('click', togglePassword);
    
    // Form submission
    form.addEventListener('submit', handleSubmit);
}

// Name Validation
function validateName() {
    const name = nameInput.value.trim();
    const errorEl = document.getElementById('nameError');
    const successEl = document.getElementById('nameSuccess');
    
    if (name === '') {
        setInputState(nameInput, 'error', errorEl, successEl, '', 'Name is required');
        validationState.name = false;
        return false;
    }
    
    if (name.length < 2) {
        setInputState(nameInput, 'error', errorEl, successEl, '', 'Name must be at least 2 characters');
        validationState.name = false;
        return false;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        setInputState(nameInput, 'error', errorEl, successEl, '', 'Name should contain only letters');
        validationState.name = false;
        return false;
    }
    
    setInputState(nameInput, 'valid', errorEl, successEl, 'Name is valid', '');
    validationState.name = true;
    return true;
}

// Email Validation
function validateEmail() {
    const email = emailInput.value.trim();
    const errorEl = document.getElementById('emailError');
    const successEl = document.getElementById('emailSuccess');
    
    if (email === '') {
        setInputState(emailInput, 'error', errorEl, successEl, '', 'Email is required');
        validationState.email = false;
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setInputState(emailInput, 'error', errorEl, successEl, '', 'Please enter a valid email address');
        validationState.email = false;
        return false;
    }
    
    setInputState(emailInput, 'valid', errorEl, successEl, 'Email is valid', '');
    validationState.email = true;
    return true;
}

// Phone Validation
function validatePhone() {
    const phone = phoneInput.value.trim();
    const errorEl = document.getElementById('phoneError');
    const successEl = document.getElementById('phoneSuccess');
    
    if (phone === '') {
        setInputState(phoneInput, 'error', errorEl, successEl, '', 'Phone number is required');
        validationState.phone = false;
        return false;
    }
    
    // Allow digits, spaces, dashes, parentheses, and + sign
    const phoneRegex = /^[\d\s\-\(\)\+]+$/;
    if (!phoneRegex.test(phone)) {
        setInputState(phoneInput, 'error', errorEl, successEl, '', 'Invalid phone number format');
        validationState.phone = false;
        return false;
    }
    
    // Remove non-digits for length check
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        setInputState(phoneInput, 'error', errorEl, successEl, '', 'Phone number must be 10-15 digits');
        validationState.phone = false;
        return false;
    }
    
    setInputState(phoneInput, 'valid', errorEl, successEl, 'Phone number is valid', '');
    validationState.phone = true;
    return true;
}

// Password Validation
function validatePassword() {
    const password = passwordInput.value;
    const errorEl = document.getElementById('passwordError');
    const successEl = document.getElementById('passwordSuccess');
    
    if (password === '') {
        setInputState(passwordInput, 'error', errorEl, successEl, '', 'Password is required');
        updateStrengthMeter(0, 'None');
        validationState.password = false;
        return false;
    }
    
    // Check password strength
    const strength = calculatePasswordStrength(password);
    updateStrengthMeter(strength.score, strength.label);
    
    // Validation rules
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    let errors = [];
    if (!minLength) errors.push('at least 8 characters');
    if (!hasUpperCase) errors.push('one uppercase letter');
    if (!hasLowerCase) errors.push('one lowercase letter');
    if (!hasNumber) errors.push('one number');
    if (!hasSpecialChar) errors.push('one special character');
    
    if (errors.length > 0) {
        setInputState(passwordInput, 'error', errorEl, successEl, '', `Password must have ${errors.join(', ')}`);
        validationState.password = false;
        return false;
    }
    
    setInputState(passwordInput, 'valid', errorEl, successEl, 'Password is strong', '');
    validationState.password = true;
    return true;
}

// Calculate Password Strength
function calculatePasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
    
    let label = 'None';
    if (score <= 2) label = 'Weak';
    else if (score <= 4) label = 'Fair';
    else if (score <= 5) label = 'Good';
    else label = 'Strong';
    
    return { score, label };
}

// Update Strength Meter UI
function updateStrengthMeter(score, label) {
    strengthFill.className = 'strength-fill';
    
    if (label === 'Weak') {
        strengthFill.classList.add('weak');
    } else if (label === 'Fair') {
        strengthFill.classList.add('fair');
    } else if (label === 'Good') {
        strengthFill.classList.add('good');
    } else if (label === 'Strong') {
        strengthFill.classList.add('strong');
    }
    
    strengthText.textContent = `Password Strength: ${label}`;
}

// Set Input State
function setInputState(input, state, errorEl, successEl, successMsg, errorMsg) {
    input.classList.remove('valid', 'invalid', 'error');
    input.classList.add(state);
    
    errorEl.textContent = errorMsg;
    successEl.textContent = successMsg;
}

// Toggle Password Visibility
function togglePassword() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    eyeIcon.textContent = type === 'password' ? '👁️' : '🙈';
}

// Handle Form Submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    
    // Check all validations passed
    if (!isNameValid || !isEmailValid || !isPhoneValid || !isPasswordValid) {
        return;
    }
    
    // Create submission object
    const submission = {
        id: Date.now(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        password: passwordInput.value, // In production, hash this!
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    saveSubmission(submission);
    
    // Update UI
    loadSubmissions();
    
    // Reset form
    form.reset();
    resetValidation();
    resetStrengthMeter();
    
    // Show success message
    alert('Registration successful! Your data has been saved.');
}

// Save Submission to localStorage
function saveSubmission(submission) {
    let submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    submissions.push(submission);
    localStorage.setItem('submissions', JSON.stringify(submissions));
}

// Load Submissions from localStorage
function loadSubmissions() {
    const submissions = JSON.parse(localStorage.getItem('submissions')) || [];
    
    submissionsList.innerHTML = '';
    
    if (submissions.length === 0) {
        submissionsList.innerHTML = '<p style="color: #999; font-style: italic;">No submissions yet</p>';
        return;
    }
    
    // Show latest first
    submissions.reverse().forEach(sub => {
        const item = document.createElement('div');
        item.className = 'submission-item';
        
        const date = new Date(sub.timestamp);
        const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
        
        item.innerHTML = `
            <p><strong>Name:</strong> ${escapeHtml(sub.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(sub.email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(sub.phone)}</p>
            <p><strong>Submitted:</strong> ${formattedDate}</p>
        `;
        
        submissionsList.appendChild(item);
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Reset Validation States
function resetValidation() {
    validationState.name = false;
    validationState.email = false;
    validationState.phone = false;
    validationState.password = false;
    
    const inputs = [nameInput, emailInput, phoneInput, passwordInput];
    inputs.forEach(input => {
        input.classList.remove('valid', 'invalid', 'error');
    });
    
    const errorMessages = document.querySelectorAll('.error-message');
    const successMessages = document.querySelectorAll('.success-message');
    
    errorMessages.forEach(msg => msg.textContent = '');
    successMessages.forEach(msg => msg.textContent = '');
}

// Reset Strength Meter
function resetStrengthMeter() {
    strengthFill.className = 'strength-fill';
    strengthFill.style.width = '0%';
    strengthText.textContent = 'Password Strength: None';
}

