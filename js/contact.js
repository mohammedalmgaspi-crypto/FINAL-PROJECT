// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    
    // Real-time validation
    nameInput.addEventListener('input', function() {
        validateContactName();
    });
    
    emailInput.addEventListener('input', function() {
        validateContactEmail();
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactName() && validateContactEmail()) {
            // Show notification
            showNotification('It has been sent.');
            form.reset();
        }
    });
});

function validateContactName() {
    const nameInput = document.getElementById('contact-name');
    const errorElement = document.getElementById('name-error');
    const value = nameInput.value.trim();
    
    if (!value) {
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!validateAlphabetic(value)) {
        errorElement.classList.add('show');
        return false;
    }
    
    errorElement.classList.remove('show');
    return true;
}

function validateContactEmail() {
    const emailInput = document.getElementById('contact-email');
    const errorElement = document.getElementById('email-error');
    const value = emailInput.value.trim();
    
    if (!value) {
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!validateEmail(value)) {
        errorElement.classList.add('show');
        return false;
    }
    
    errorElement.classList.remove('show');
    return true;
}
