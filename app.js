// Jay Textiles HMS - Static Website Version
// Main application logic

class HMSApp {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupNavigation();
        this.showCurrentPage();
    }

    loadFromStorage() {
        const userData = localStorage.getItem('hms_current_user');
        if (userData) {
            this.currentUser = JSON.parse(userData);
        }
    }

    saveToStorage() {
        if (this.currentUser) {
            localStorage.setItem('hms_current_user', JSON.stringify(this.currentUser));
        }
    }

    setupNavigation() {
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => {
            this.showCurrentPage();
        });
    }

    navigateTo(page) {
        window.location.hash = page;
        this.showCurrentPage();
    }

    showCurrentPage() {
        const hash = window.location.hash.substring(1) || 'login';

        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.style.display = 'none';
        });

        // Show current page
        const currentPage = document.getElementById(hash);
        if (currentPage) {
            currentPage.style.display = 'block';
            this.updateNavigation(hash);
        } else {
            // If page doesn't exist, show login
            this.showLogin();
        }
    }

    updateNavigation(activePage) {
        // Update navigation links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(activePage)) {
                link.classList.add('active');
            }
        });
    }

    showLogin() {
        this.currentUser = null;
        localStorage.removeItem('hms_current_user');
        window.location.hash = 'login';
        this.showCurrentPage();
    }

    login(email, password, role) {
        // Check demo accounts
        const demoAccounts = {
            'admin@jaytextiles.com': { password: 'admin123', role: 'hr_admin', name: 'HR Admin', ticket: '000001' },
            'welfare@jaytextiles.com': { password: 'welfare123', role: 'welfare_manager', name: 'Welfare Manager', ticket: '000002' },
            'nurse@jaytextiles.com': { password: 'nurse123', role: 'nurse', name: 'Nurse', ticket: '000003' },
            'warden@jaytextiles.com': { password: 'warden123', role: 'warden', name: 'Warden User', ticket: '123456' }
        };

        if (demoAccounts[email] && demoAccounts[email].password === password && demoAccounts[email].role === role) {
            this.currentUser = {
                email: email,
                name: demoAccounts[email].name,
                role: role,
                ticket: demoAccounts[email].ticket
            };
            this.saveToStorage();
            this.navigateTo(`${role}_dashboard`);
            return true;
        }

        return false;
    }

    logout() {
        this.showLogin();
    }

    showMessage(message, type = 'success') {
        const messageEl = document.getElementById('message');
        if (messageEl) {
            messageEl.className = `message ${type}-message`;
            messageEl.textContent = message;
            messageEl.style.display = 'block';

            setTimeout(() => {
                messageEl.style.display = 'none';
            }, 3000);
        }
    }
}

// Global app instance
const hmsApp = new HMSApp();

// Make functions globally available
window.showDemoAccounts = function() {
    document.getElementById('demoModal').style.display = 'block';
};

window.closeDemoModal = function() {
    document.getElementById('demoModal').style.display = 'none';
};

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('demoModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};