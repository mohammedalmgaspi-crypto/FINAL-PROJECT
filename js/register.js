// Student Register Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('student-form').addEventListener('submit', saveStudentData);
});

function hideAllSections() {
    document.getElementById('add-form-section').style.display = 'none';
    document.getElementById('view-form-section').style.display = 'none';
    document.getElementById('delete-form-section').style.display = 'none';
    document.getElementById('view-result').innerHTML = '';
}

function showAddForm() {
    hideAllSections();
    document.getElementById('add-form-section').style.display = 'block';
    document.getElementById('form-title').textContent = 'Add Student';
    document.getElementById('student-form').reset();
    document.getElementById('student_ID').readOnly = false;
}

function showViewForm() {
    hideAllSections();
    document.getElementById('view-form-section').style.display = 'block';
}

function showDeleteForm() {
    hideAllSections();
    document.getElementById('delete-form-section').style.display = 'block';
}

function saveStudentData(e) {
    e.preventDefault();
    
    const formData = {
        student_ID: document.getElementById('student_ID').value,
        student_En_Name: document.getElementById('student_En_Name').value,
        student_Arb_Name: document.getElementById('student_Arb_Name').value,
        student_Password: document.getElementById('student_Password').value,
        student_department_Name: document.getElementById('student_department_Name').value,
        student_department_id: document.getElementById('student_department_id').value,
        student_Email: document.getElementById('student_Email').value,
        student_phone: document.getElementById('student_phone').value,
        student_Gender: document.getElementById('student_Gender').value,
        student_BoD: document.getElementById('student_BoD').value
    };
    
    // Validate email
    if (!validateEmail(formData.student_Email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Validate phone
    if (!validatePhone(formData.student_phone)) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    saveStudent(formData);
    showNotification('Student registered successfully!');
    document.getElementById('student-form').reset();
    hideAllSections();
}

function viewStudent(e) {
    e.preventDefault();
    const studentId = document.getElementById('view_student_ID').value;
    const student = getStudent(studentId);
    const resultDiv = document.getElementById('view-result');
    
    if (student) {
        resultDiv.innerHTML = `
            <div class="card">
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
                    <div class="info-value">${student.student_department_Name} (${student.student_department_id})</div>
                </div>
            </div>
        `;
    } else {
        resultDiv.innerHTML = '<p style="color: #dc3545;">Student not found!</p>';
    }
}

function deleteStudentData(e) {
    e.preventDefault();
    const studentId = document.getElementById('delete_student_ID').value;
    const student = getStudent(studentId);
    
    if (student) {
        if (confirm(`Are you sure you want to delete student ${studentId}?`)) {
            deleteStudent(studentId);
            showNotification('Student deleted successfully!');
            document.getElementById('delete-form').reset();
            hideAllSections();
        }
    } else {
        alert('Student not found!');
    }
}
