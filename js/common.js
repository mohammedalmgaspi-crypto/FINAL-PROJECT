// Common JavaScript functions

// Initialize theme and year on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggle(savedTheme);

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Check login status
    checkLoginStatus();
});

// Theme Toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '🌙 Light/Dark' : '☀️ Light/Dark';
    }
}

// Login Status
function checkLoginStatus() {
    const currentUser = localStorage.getItem('currentUser');
    const loginLink = document.getElementById('login-link');
    
    if (loginLink) {
        if (currentUser) {
            loginLink.textContent = 'Logout';
            loginLink.href = '#';
            loginLink.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        } else {
            loginLink.textContent = 'Login';
            loginLink.href = 'login.html';
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Context Menu
function toggleContextMenu(event, menuId) {
    event.stopPropagation();
    const menus = document.querySelectorAll('.context-menu-list');
    menus.forEach(menu => {
        if (menu.id !== menuId) {
            menu.classList.remove('show');
        }
    });
    
    const menu = document.getElementById(menuId);
    if (menu) {
        menu.classList.toggle('show');
    }
}

// Close context menus when clicking outside
document.addEventListener('click', function() {
    const menus = document.querySelectorAll('.context-menu-list');
    menus.forEach(menu => menu.classList.remove('show'));
});

// Student Storage Functions
function saveStudent(studentData) {
    const studentId = studentData.student_ID;
    localStorage.setItem(`student_${studentId}`, JSON.stringify(studentData));
}

function getStudent(studentId) {
    const studentData = localStorage.getItem(`student_${studentId}`);
    return studentData ? JSON.parse(studentData) : null;
}

function deleteStudent(studentId) {
    localStorage.removeItem(`student_${studentId}`);
}

function getAllStudents() {
    const students = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('student_')) {
            students.push(JSON.parse(localStorage.getItem(key)));
        }
    }
    return students;
}

// Department Storage Functions
function saveDepartment(deptData) {
    const deptId = deptData.department_ID;
    const departments = getDepartments();
    const index = departments.findIndex(d => d.department_ID === deptId);
    if (index >= 0) {
        departments[index] = deptData;
    } else {
        departments.push(deptData);
    }
    localStorage.setItem('departments', JSON.stringify(departments));
}

function getDepartment(deptId) {
    const departments = getDepartments();
    return departments.find(d => d.department_ID === deptId) || null;
}

function getDepartments() {
    const data = localStorage.getItem('departments');
    return data ? JSON.parse(data) : [];
}

function deleteDepartment(deptId) {
    const departments = getDepartments();
    const filtered = departments.filter(d => d.department_ID !== deptId);
    localStorage.setItem('departments', JSON.stringify(filtered));
}

// Teacher Storage Functions
function saveTeacher(teacherData, deptId) {
    const teachers = getTeachers(deptId);
    const index = teachers.findIndex(t => t.teacher_ID === teacherData.teacher_ID);
    if (index >= 0) {
        teachers[index] = teacherData;
    } else {
        teachers.push(teacherData);
    }
    localStorage.setItem(`teachers_${deptId}`, JSON.stringify(teachers));
}

function getTeachers(deptId) {
    const data = localStorage.getItem(`teachers_${deptId}`);
    return data ? JSON.parse(data) : [];
}

function deleteTeacher(teacherId, deptId) {
    const teachers = getTeachers(deptId);
    const filtered = teachers.filter(t => t.teacher_ID !== teacherId);
    localStorage.setItem(`teachers_${deptId}`, JSON.stringify(filtered));
}

// Course Storage Functions
function saveCourse(courseData, deptId) {
    const courses = getCourses(deptId);
    const index = courses.findIndex(c => c.course_ID === courseData.course_ID);
    if (index >= 0) {
        courses[index] = courseData;
    } else {
        courses.push(courseData);
    }
    localStorage.setItem(`courses_${deptId}`, JSON.stringify(courses));
}

function getCourses(deptId) {
    const data = localStorage.getItem(`courses_${deptId}`);
    return data ? JSON.parse(data) : [];
}

function deleteCourse(courseId, deptId) {
    const courses = getCourses(deptId);
    const filtered = courses.filter(c => c.course_ID !== courseId);
    localStorage.setItem(`courses_${deptId}`, JSON.stringify(filtered));
}

// Activity/News Storage Functions
function saveActivity(activityData) {
    const activities = getActivities();
    if (activityData.id) {
        const index = activities.findIndex(a => a.id === activityData.id);
        if (index >= 0) {
            activities[index] = activityData;
        }
    } else {
        activityData.id = Date.now().toString();
        activities.push(activityData);
    }
    localStorage.setItem('activities', JSON.stringify(activities));
}

function getActivities() {
    const data = localStorage.getItem('activities');
    return data ? JSON.parse(data) : [];
}

function deleteActivity(activityId) {
    const activities = getActivities();
    const filtered = activities.filter(a => a.id !== activityId);
    localStorage.setItem('activities', JSON.stringify(filtered));
}

// Form Validation
function validateAlphabetic(value) {
    return /^[A-Za-z\s]+$/.test(value);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[0-9+\-\s()]+$/.test(phone);
}
