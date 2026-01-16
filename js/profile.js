// Student Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUserStr = localStorage.getItem('currentUser');
    if (!currentUserStr) {
        window.location.href = 'login.html';
        return;
    }
    
    const currentUser = JSON.parse(currentUserStr);
    loadProfile(currentUser);
    
    // Update login link to logout
    const loginLink = document.getElementById('login-link');
    if (loginLink) {
        loginLink.textContent = 'Logout';
        loginLink.href = '#';
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
});

function loadProfile(student) {
    // Set student name
    document.getElementById('student-name').textContent = student.student_En_Name;
    
    // Set profile image (you can enhance this to load actual images)
    const profileImage = document.getElementById('profile-image');
    profileImage.src = `https://via.placeholder.com/200x200/4a90e2/ffffff?text=${student.student_ID}`;
    
    // Load profile information
    const profileInfo = document.getElementById('profile-info');
    profileInfo.innerHTML = `
        <h3>Student Information</h3>
        <div class="info-row">
            <div class="info-label">Student ID:</div>
            <div class="info-value">${student.student_ID}</div>
        </div>
        <div class="info-row">
            <div class="info-label">English Name:</div>
            <div class="info-value">${student.student_En_Name}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Arabic Name:</div>
            <div class="info-value">${student.student_Arb_Name}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Email:</div>
            <div class="info-value">${student.student_Email}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Phone:</div>
            <div class="info-value">${student.student_phone}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Gender:</div>
            <div class="info-value">${student.student_Gender}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Birthdate:</div>
            <div class="info-value">${student.student_BoD}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Department:</div>
            <div class="info-value">${student.student_department_Name}</div>
        </div>
        <div class="info-row">
            <div class="info-label">Department ID:</div>
            <div class="info-value">${student.student_department_id}</div>
        </div>
    `;
}
