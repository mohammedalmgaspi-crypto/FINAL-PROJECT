// Login Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'profile.html';
        return;
    }
    
    document.getElementById('login-form').addEventListener('submit', handleLogin);
});

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    // Get student data
    const student = getStudent(username);
    
    if (student && student.student_Password === password) {
        // Login successful
        localStorage.setItem('currentUser', JSON.stringify(student));
        showNotification('Login successful!');
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 500);
    } else {
        // Login failed
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    }
}
