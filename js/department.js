// Department Detail Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const deptId = urlParams.get('id');
    
    if (deptId) {
        loadDepartment(deptId);
    }
    
    document.getElementById('department-form').addEventListener('submit', saveDepartmentData);
});

function loadDepartment(deptId) {
    const dept = getDepartment(deptId);
    if (dept) {
        document.getElementById('department_ID').value = dept.department_ID;
        document.getElementById('department_En_Name').value = dept.department_En_Name;
        document.getElementById('department_Arb_Name').value = dept.department_Arb_Name;
        document.getElementById('department_En_Head_Name').value = dept.department_En_Head_Name;
        document.getElementById('department_Arb_Head_Name').value = dept.department_Arb_Head_Name;
        document.getElementById('department_Total_credits').value = dept.department_Total_credits;
        document.getElementById('department_ID').readOnly = true;
    }
}

function saveDepartmentData(e) {
    e.preventDefault();
    
    const formData = {
        department_ID: document.getElementById('department_ID').value,
        department_En_Name: document.getElementById('department_En_Name').value,
        department_Arb_Name: document.getElementById('department_Arb_Name').value,
        department_En_Head_Name: document.getElementById('department_En_Head_Name').value,
        department_Arb_Head_Name: document.getElementById('department_Arb_Head_Name').value,
        department_Total_credits: parseInt(document.getElementById('department_Total_credits').value)
    };
    
    saveDepartment(formData);
    showNotification('Department saved successfully!');
    setTimeout(() => {
        window.location.href = 'departments.html';
    }, 1000);
}
