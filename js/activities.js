// Activities Page JavaScript

// Initialize activities on page load
document.addEventListener('DOMContentLoaded', function() {
    loadActivities();
    initializeSampleActivities();
});

function initializeSampleActivities() {
    const activities = getActivities();
    if (activities.length === 0) {
        const sampleActivities = [
            {
                id: '1',
                title: 'IT Department Annual Conference',
                content: 'Join us for the annual IT Department conference featuring keynote speakers, workshops, and networking opportunities.',
                date: '2024-03-15',
                header: 'Conference',
                footer: 'IT Department'
            },
            {
                id: '2',
                title: 'New Computer Science Program Launch',
                content: 'We are excited to announce the launch of our new Computer Science program starting next semester.',
                date: '2024-02-20',
                header: 'Announcement',
                footer: 'Academic Affairs'
            },
            {
                id: '3',
                title: 'Student Hackathon 2024',
                content: 'Participate in our annual hackathon competition. Prizes and opportunities await!',
                date: '2024-04-10',
                header: 'Event',
                footer: 'Student Affairs'
            }
        ];
        localStorage.setItem('activities', JSON.stringify(sampleActivities));
    }
}

function loadActivities() {
    const activities = getActivities();
    const grid = document.getElementById('activities-grid');
    
    if (activities.length === 0) {
        grid.innerHTML = '<p>No activities available.</p>';
        return;
    }
    
    // Sort by date (newest first)
    activities.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    grid.innerHTML = activities.map(activity => `
        <div class="card" data-id="${activity.id}">
            <div class="context-menu" onclick="toggleContextMenu(event, 'menu-${activity.id}')">⋯</div>
            <ul class="context-menu-list" id="menu-${activity.id}">
                <li onclick="showActivityDetail('${activity.id}')">Detail</li>
                <li onclick="deleteActivityCard('${activity.id}')">Delete</li>
                <li onclick="markActivityRead('${activity.id}', true)">Read</li>
                <li onclick="markActivityRead('${activity.id}', false)">Unread</li>
            </ul>
            <div class="card-header">${activity.header || 'News'}</div>
            <div class="card-date">${formatDate(activity.date)}</div>
            <div style="font-weight: bold; margin: 0.5rem 0;">${activity.title}</div>
            <div class="card-footer">${activity.footer || 'IT College'}</div>
        </div>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function showActivityDetail(activityId) {
    const activities = getActivities();
    const activity = activities.find(a => a.id === activityId);
    
    if (!activity) return;
    
    const modal = document.getElementById('activity-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modalTitle.textContent = activity.title;
    modalBody.innerHTML = `
        <p><strong>Date:</strong> ${formatDate(activity.date)}</p>
        <p><strong>Category:</strong> ${activity.header || 'News'}</p>
        <p><strong>Source:</strong> ${activity.footer || 'IT College'}</p>
        <hr style="margin: 1rem 0; border: none; border-top: 1px solid var(--card-border);">
        <p><strong>Details:</strong></p>
        <p>${activity.content || 'No additional details available.'}</p>
    `;
    
    modal.classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

function deleteActivityCard(activityId) {
    if (confirm('Are you sure you want to delete this activity?')) {
        deleteActivity(activityId);
        loadActivities();
        showNotification('Activity deleted successfully');
    }
}

function markActivityRead(activityId, isRead) {
    const activities = getActivities();
    const activity = activities.find(a => a.id === activityId);
    if (activity) {
        activity.isRead = isRead;
        saveActivity(activity);
        showNotification(`Activity marked as ${isRead ? 'read' : 'unread'}`);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('activity-modal');
    if (event.target === modal) {
        closeModal('activity-modal');
    }
}
