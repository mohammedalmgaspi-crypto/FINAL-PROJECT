// Courses Page JavaScript

let currentDeptId = null;
let editingCourseId = null;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    currentDeptId = urlParams.get('dept');
    
    if (!currentDeptId) {
        window.location.href = 'departments.html';
        return;
    }
    
    const dept = getDepartment(currentDeptId);
    if (dept) {
        document.getElementById('page-title').textContent = `${dept.department_En_Name} - Courses`;
    }
    
    loadCourses();
    document.getElementById('course-form').addEventListener('submit', saveCourseData);
});

function loadCourses() {
    const courses = getCourses(currentDeptId);
    const tbody = document.getElementById('courses-tbody');
    
    if (courses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No courses found. Click "Add Course" to add one.</td></tr>';
        return;
    }
    
    tbody.innerHTML = courses.map(course => `
        <tr>
            <td>${course.course_ID}</td>
            <td>${course.course_En_Name}</td>
            <td>${course.course_Arb_Name}</td>
            <td>${course.course_Credit}</td>
            <td>${course.course_Status}</td>
            <td>${course.is_Active === 'true' || course.is_Active === true ? 'Yes' : 'No'}</td>
            <td>
                <button class="btn btn-secondary" onclick="editCourse('${course.course_ID}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteCourseRow('${course.course_ID}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function showCourseForm(courseId = null) {
    editingCourseId = courseId;
    const modal = document.getElementById('course-modal');
    const form = document.getElementById('course-form');
    
    if (courseId) {
        const courses = getCourses(currentDeptId);
        const course = courses.find(c => c.course_ID === courseId);
        if (course) {
            document.getElementById('course_ID').value = course.course_ID;
            document.getElementById('course_En_Name').value = course.course_En_Name;
            document.getElementById('course_Arb_Name').value = course.course_Arb_Name;
            document.getElementById('course_Credit').value = course.course_Credit;
            document.getElementById('course_Status').value = course.course_Status;
            document.getElementById('is_Active').value = course.is_Active;
            document.getElementById('course_ID').readOnly = true;
        }
    } else {
        form.reset();
        document.getElementById('course_ID').readOnly = false;
    }
    
    modal.classList.add('show');
}

function closeCourseModal() {
    document.getElementById('course-modal').classList.remove('show');
    editingCourseId = null;
    document.getElementById('course-form').reset();
}

function saveCourseData(e) {
    e.preventDefault();
    
    const formData = {
        course_ID: document.getElementById('course_ID').value,
        course_En_Name: document.getElementById('course_En_Name').value,
        course_Arb_Name: document.getElementById('course_Arb_Name').value,
        course_Credit: parseFloat(document.getElementById('course_Credit').value),
        course_Status: document.getElementById('course_Status').value,
        is_Active: document.getElementById('is_Active').value
    };
    
    saveCourse(formData, currentDeptId);
    showNotification('Course saved successfully!');
    closeCourseModal();
    loadCourses();
}

function editCourse(courseId) {
    showCourseForm(courseId);
}

function deleteCourseRow(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        deleteCourse(courseId, currentDeptId);
        showNotification('Course deleted successfully');
        loadCourses();
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('course-modal');
    if (event.target === modal) {
        closeCourseModal();
    }
}
