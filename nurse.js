// Nurse functionality

document.addEventListener('DOMContentLoaded', function() {
    if (hmsApp.currentUser && hmsApp.currentUser.role === 'nurse') {
        initializeNurseDashboard();
        setupCycleForm();
    }
});

function initializeNurseDashboard() {
    document.getElementById('nurse_name').textContent = hmsApp.currentUser.name;
}

function setupCycleForm() {
    const form = document.getElementById('cycleForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const girlId = document.getElementById('girl_select').value;
            const startDate = document.getElementById('cycle_start').value;
            const endDate = document.getElementById('cycle_end').value;

            if (!girlId || !startDate) {
                showCycleMessage('Please fill in all required fields', 'error');
                return;
            }

            if (endDate && new Date(startDate) >= new Date(endDate)) {
                showCycleMessage('End date must be after start date', 'error');
                return;
            }

            // Simulate saving cycle data
            const cycleData = {
                id: Date.now(),
                girlId: girlId,
                startDate: startDate,
                endDate: endDate || 'Ongoing',
                submitted: new Date().toISOString().split('T')[0]
            };

            saveCycleEntry(cycleData);
            showCycleMessage('Cycle entry added successfully!', 'success');

            // Reset form
            form.reset();

            // Redirect after delay
            setTimeout(() => {
                hmsApp.navigateTo('nurse_dashboard');
            }, 2000);
        });
    }
}

function saveCycleEntry(entry) {
    const entries = getCycleEntries();
    entries.push(entry);
    localStorage.setItem('cycle_entries', JSON.stringify(entries));
}

function getCycleEntries() {
    const stored = localStorage.getItem('cycle_entries');
    return stored ? JSON.parse(stored) : [];
}

function showCycleMessage(message, type) {
    const messageEl = document.getElementById('cycle_message');
    if (messageEl) {
        messageEl.className = `message ${type}-message`;
        messageEl.textContent = message;
        messageEl.style.display = 'block';

        setTimeout(() => {
            messageEl.style.display = 'none';
        }, 3000);
    }
}

function editCycle(id) {
    alert(`Edit Cycle Entry #${id}

(This would open an edit form in the real system)`);
}

function deleteCycle(id) {
    if (confirm(`Delete cycle entry #${id}? This action cannot be undone.`)) {
        alert(`Cycle entry #${id} has been deleted.`);
        hmsApp.showMessage('Cycle entry deleted successfully!', 'success');
    }
}