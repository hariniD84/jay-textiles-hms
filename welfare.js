// Welfare Manager functionality

document.addEventListener('DOMContentLoaded', function() {
    if (hmsApp.currentUser && hmsApp.currentUser.role === 'welfare_manager') {
        initializeWelfareDashboard();
    }
});

function initializeWelfareDashboard() {
    document.getElementById('welfare_name').textContent = hmsApp.currentUser.name;
}

function generateCycleReport() {
    alert(`Cycle Tracking Report - December 2024:
• Total Girls: 45
• Girls with Cycles: 32
• Compliance Rate: 71%
• Average Cycle Length: 29 days

(This report would be emailed to HR Admin in a real system)`);
}