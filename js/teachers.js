// Teachers Page JavaScript

let currentDeptId = null;
let editingTeacherId = null;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    currentDeptId = urlParams.get('dept');
    
    if (!currentDeptId) {
        window.location.href = 'departments.html';
        return;
    }
    
    const dept = getDepartment(currentDeptId);
    if (dept) {
        document.getElementById('page-title').textContent = `${dept.department_En_Name} - Teachers`;
    }
    
    loadTeachers();
    document.getElementById('teacher-form').addEventListener('submit', saveTeacherData);
});

function loadTeachers() {
    const teachers = getTeachers(currentDeptId);
    const tbody = document.getElementById('teachers-tbody');
    
    if (teachers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No teachers found. Click "Add Teacher" to add one.</td></tr>';
        return;
    }
    
    tbody.innerHTML = teachers.map(teacher => `
        <tr>
            <td>${teacher.teacher_ID}</td>
            <td>${teacher.teacher_En_Name}</td>
            <td>${teacher.teacher_Arb_Name}</td>
            <td>${teacher.teacher_prefix}</td>
            <td>${teacher.teacher_degree}</td>
            <td>
                <button class="btn btn-secondary" onclick="editTeacher('${teacher.teacher_ID}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteTeacherRow('${teacher.teacher_ID}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function showTeacherForm(teacherId = null) {
    editingTeacherId = teacherId;
    const modal = document.getElementById('teacher-modal');
    const form = document.getElementById('teacher-form');
    
    if (teacherId) {
        const teachers = getTeachers(currentDeptId);
        const teacher = teachers.find(t => t.teacher_ID === teacherId);
        if (teacher) {
            document.getElementById('teacher_ID').value = teacher.teacher_ID;
            document.getElementById('teacher_En_Name').value = teacher.teacher_En_Name;
            document.getElementById('teacher_Arb_Name').value = teacher.teacher_Arb_Name;
            document.getElementById('teacher_prefix').value = teacher.teacher_prefix;
            document.getElementById('teacher_degree').value = teacher.teacher_degree;
            document.getElementById('teacher_ID').readOnly = true;
        }
    } else {
        form.reset();
        document.getElementById('teacher_ID').readOnly = false;
    }
    
    modal.classList.add('show');
}

function closeTeacherModal() {
    document.getElementById('teacher-modal').classList.remove('show');
    editingTeacherId = null;
    document.getElementById('teacher-form').reset();
}

function saveTeacherData(e) {
    e.preventDefault();
    
    const formData = {
        teacher_ID: document.getElementById('teacher_ID').value,
        teacher_En_Name: document.getElementById('teacher_En_Name').value,
        teacher_Arb_Name: document.getElementById('teacher_Arb_Name').value,
        teacher_prefix: document.getElementById('teacher_prefix').value,
        teacher_degree: document.getElementById('teacher_degree').value
    };
    
    saveTeacher(formData, currentDeptId);
    showNotification('Teacher saved successfully!');
    closeTeacherModal();
    loadTeachers();
}

function editTeacher(teacherId) {
    showTeacherForm(teacherId);
}

function deleteTeacherRow(teacherId) {
    if (confirm('Are you sure you want to delete this teacher?')) {
        deleteTeacher(teacherId, currentDeptId);
        showNotification('Teacher deleted successfully');
        loadTeachers();
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('teacher-modal');
    if (event.target === modal) {
        closeTeacherModal();
    }
}
