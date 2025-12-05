// Authentication functionality

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    if (hmsApp.currentUser) {
        hmsApp.navigateTo(`${hmsApp.currentUser.role}_dashboard`);
        return;
    }

    // Setup login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            if (hmsApp.login(email, password, role)) {
                hmsApp.showMessage('Login successful!', 'success');
            } else {
                hmsApp.showMessage('Invalid credentials. Try demo accounts.', 'error');
            }
        });
    }
});