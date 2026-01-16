// Departments Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSampleDepartments();
    loadDepartments();
});

function initializeSampleDepartments() {
    const departments = getDepartments();
    if (departments.length === 0) {
        const sampleDepartments = [
            {
                department_ID: 'CS101',
                department_En_Name: 'Computer Science',
                department_Arb_Name: 'علوم الحاسوب',
                department_En_Head_Name: 'Dr. John Smith',
                department_Arb_Head_Name: 'د. جون سميث',
                department_Total_credits: 120,
                studentCount: 250
            },
            {
                department_ID: 'IT102',
                department_En_Name: 'Network Engineering',
                department_Arb_Name: 'هندسة الشبكات',
                department_En_Head_Name: 'Dr. Sarah Johnson',
                department_Arb_Head_Name: 'د. سارة جونسون',
                department_Total_credits: 120,
                studentCount: 180
            },
            {
                department_ID: 'SE103',
                department_En_Name: 'Software Engineering',
                department_Arb_Name: 'هندسة البرمجيات',
                department_En_Head_Name: 'Dr. Ahmed Ali',
                department_Arb_Head_Name: 'د. أحمد علي',
                department_Total_credits: 135,
                studentCount: 200
            }
        ];
        localStorage.setItem('departments', JSON.stringify(sampleDepartments));
    }
}

function loadDepartments() {
    const departments = getDepartments();
    const grid = document.getElementById('departments-grid');
    
    if (departments.length === 0) {
        grid.innerHTML = '<p>No departments available.</p>';
        return;
    }
    
    grid.innerHTML = departments.map(dept => `
        <div class="card" data-id="${dept.department_ID}">
            <div class="context-menu" onclick="toggleContextMenu(event, 'menu-${dept.department_ID}')">⋯</div>
            <ul class="context-menu-list" id="menu-${dept.department_ID}">
                <li onclick="editDepartment('${dept.department_ID}')">Edit</li>
                <li onclick="viewTeachers('${dept.department_ID}')">Teachers</li>
                <li onclick="viewCourses('${dept.department_ID}')">Courses</li>
            </ul>
            <div class="card-header">${dept.department_En_Name}</div>
            <div style="margin: 1rem 0;">
                <p><strong>Arabic Name:</strong> ${dept.department_Arb_Name}</p>
                <p><strong>Head:</strong> ${dept.department_En_Head_Name}</p>
                <p><strong>Total Credits:</strong> ${dept.department_Total_credits}</p>
                <p><strong>Number of Students:</strong> ${dept.studentCount || 0}</p>
            </div>
            <div class="card-footer">Department ID: ${dept.department_ID}</div>
        </div>
    `).join('');
}

function editDepartment(deptId) {
    window.location.href = `department.html?id=${deptId}`;
}

function viewTeachers(deptId) {
    window.location.href = `teachers.html?dept=${deptId}`;
}

function viewCourses(deptId) {
    window.location.href = `courses.html?dept=${deptId}`;
}
