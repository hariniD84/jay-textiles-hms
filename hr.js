// HR Admin functionality

document.addEventListener('DOMContentLoaded', function() {
    if (hmsApp.currentUser && hmsApp.currentUser.role === 'hr_admin') {
        initializeHRDashboard();
    }
});

function initializeHRDashboard() {
    document.getElementById('hr_name').textContent = hmsApp.currentUser.name;
}

function approveRequest(ticketNumber) {
    if (confirm(`Approve leave request for Ticket #${ticketNumber}?`)) {
        alert(`Request for Ticket #${ticketNumber} has been approved!`);
        hmsApp.showMessage('Request approved successfully!', 'success');
    }
}

function rejectRequest(ticketNumber) {
    if (confirm(`Reject leave request for Ticket #${ticketNumber}?`)) {
        alert(`Request for Ticket #${ticketNumber} has been rejected.`);
        hmsApp.showMessage('Request rejected successfully!', 'success');
    }
}

function sendEmailReport() {
    alert(`Email report sent to harinidhanush02@gmail.com

Report includes:
• Shift strength data
• Cycle tracking summary
• Leave request statistics

(This simulates email functionality in the real system)`);
}

function exportShiftReport() {
    alert(`Shift Report Exported:

SHIFT STRENGTH REPORT - December 2024

Shift A:
  SPG: 12 employees
  PRE: 8 employees
  A/C: 6 employees
  MAINT: 4 employees
  Total: 30

Shift B:
  SPG: 10 employees
  PRE: 7 employees
  A/C: 5 employees
  MAINT: 3 employees
  Total: 25

(Report would be downloaded as PDF/Excel in real system)`);
}

function exportCycleReport() {
    alert(`Cycle Report Exported:

CYCLE TRACKING REPORT - December 2024

• Total Girls: 45
• Girls with Cycles: 32
• Compliance Rate: 71%
• Average Cycle Length: 29 days
• Report Generated: 2024-12-05

(Report would be downloaded as PDF in real system)`);
}