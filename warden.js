// Warden dashboard functionality

document.addEventListener('DOMContentLoaded', function() {
    if (hmsApp.currentUser && hmsApp.currentUser.role === 'warden') {
        initializeWardenDashboard();
        setupLeaveRequestForm();
    }
});

function initializeWardenDashboard() {
    // Populate user information
    document.getElementById('warden_name').textContent = hmsApp.currentUser.name;
    document.getElementById('warden_ticket').textContent = hmsApp.currentUser.ticket;

    // Simulate loading user data from localStorage or defaults
    const wardenData = getWardenData();
    document.getElementById('warden_department').textContent = wardenData.department;
    document.getElementById('warden_room').textContent = wardenData.room;
    document.getElementById('warden_mobile').textContent = wardenData.mobile;
    document.getElementById('warden_shift').textContent = wardenData.shift;
    document.getElementById('warden_agent').textContent = wardenData.agent;
    document.getElementById('warden_last_leave').textContent = wardenData.lastLeave;
}

function getWardenData() {
    // In a real app, this would come from a database
    // For demo purposes, we'll use default data or localStorage
    const defaultData = {
        department: 'SPG',
        room: '5',
        mobile: '9876543210',
        shift: 'A',
        agent: 'Sample Agent',
        lastLeave: '2024-01-15'
    };

    const stored = localStorage.getItem('warden_data');
    return stored ? JSON.parse(stored) : defaultData;
}

function setupLeaveRequestForm() {
    const form = document.getElementById('leaveRequestForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const startDate = document.getElementById('start_date').value;
            const endDate = document.getElementById('end_date').value;
            const isOnDuty = document.getElementById('is_on_duty').checked;

            if (new Date(startDate) >= new Date(endDate)) {
                showRequestMessage('End date must be after start date', 'error');
                return;
            }

            // Simulate form submission
            const requestData = {
                id: Date.now(),
                startDate: startDate,
                endDate: endDate,
                isOnDuty: isOnDuty,
                status: 'pending_welfare',
                submitted: new Date().toISOString().split('T')[0]
            };

            // Save to localStorage (simulate database)
            saveLeaveRequest(requestData);

            showRequestMessage('Leave request submitted successfully!', 'success');

            // Reset form
            form.reset();

            // Redirect to dashboard after delay
            setTimeout(() => {
                hmsApp.navigateTo('warden_dashboard');
            }, 2000);
        });
    }
}

function saveLeaveRequest(request) {
    const requests = getLeaveRequests();
    requests.push(request);
    localStorage.setItem('warden_requests', JSON.stringify(requests));
}

function getLeaveRequests() {
    const stored = localStorage.getItem('warden_requests');
    return stored ? JSON.parse(stored) : [
        {
            id: 1,
            startDate: '2024-12-20',
            endDate: '2024-12-25',
            isOnDuty: false,
            status: 'pending_welfare',
            submitted: '2024-12-01'
        },
        {
            id: 2,
            startDate: '2024-11-10',
            endDate: '2024-11-15',
            isOnDuty: false,
            status: 'approved',
            submitted: '2024-11-01'
        }
    ];
}

function showRequestMessage(message, type) {
    const messageEl = document.getElementById('request_message');
    if (messageEl) {
        messageEl.className = `message ${type}-message`;
        messageEl.textContent = message;
        messageEl.style.display = 'block';

        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 3000);
    }
}

function generateReport() {
    // Simple report generation
    const requests = getLeaveRequests();
    const totalRequests = requests.length;
    const pendingRequests = requests.filter(r => r.status === 'pending_welfare').length;
    const approvedRequests = requests.filter(r => r.status === 'approved').length;

    alert(`Leave Request Report:
Total Requests: ${totalRequests}
Pending: ${pendingRequests}
Approved: ${approvedRequests}

(This is a demo - full reporting available in HR Admin panel)`);
}