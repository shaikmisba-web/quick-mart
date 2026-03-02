class Auth {
    constructor() {
        this.user = this.loadUser();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const authBtn = document.getElementById('authBtn');
        const authModal = document.getElementById('authModal');
        const closeBtn = authModal.querySelector('.close');
        const overlay = document.getElementById('overlay');

        authBtn.addEventListener('click', () => {
            if (this.user) {
                this.logout();
            } else {
                this.openModal();
            }
        });

        closeBtn.addEventListener('click', () => this.closeModal());
        overlay.addEventListener('click', () => this.closeModal());

        document.getElementById('loginToggle').addEventListener('click', () => this.switchToLogin());
        document.getElementById('signupToggle').addEventListener('click', () => this.switchToSignup());

        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('signupForm').addEventListener('submit', (e) => this.handleSignup(e));
    }

    openModal() {
        document.getElementById('authModal').classList.add('active');
        document.getElementById('overlay').classList.add('active');
    }

    closeModal() {
        document.getElementById('authModal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    }

    switchToLogin() {
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('signupForm').classList.remove('active');
        document.getElementById('loginToggle').classList.add('active');
        document.getElementById('signupToggle').classList.remove('active');
    }

    switchToSignup() {
        document.getElementById('signupForm').classList.add('active');
        document.getElementById('loginForm').classList.remove('active');
        document.getElementById('signupToggle').classList.add('active');
        document.getElementById('loginToggle').classList.remove('active');
    }

    async handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const response = await API.login(username, password);
            if (response.user) {
                this.user = response.user;
                this.saveUser(this.user);
                this.updateAuthUI();
                this.closeModal();
                document.getElementById('loginForm').reset();
                alert('Login successful!');
                window.app.loadCart();
            }
        } catch (error) {
            document.getElementById('loginError').textContent = 'Login failed. Please try again.';
        }
    }

    async handleSignup(e) {
        e.preventDefault();
        const username = document.getElementById('signupUsername').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const phone = document.getElementById('signupPhone').value;

        try {
            const response = await API.register(username, email, password, phone);
            if (response.user) {
                alert('Registration successful! Please log in.');
                this.switchToLogin();
                document.getElementById('signupForm').reset();
            }
        } catch (error) {
            document.getElementById('signupError').textContent = 'Registration failed. Please try again.';
        }
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
        this.updateAuthUI();
        alert('Logged out successfully!');
    }

    updateAuthUI() {
        const authBtn = document.getElementById('authBtn');
        if (this.user) {
            authBtn.textContent = `${this.user.username} (Logout)`;
        } else {
            authBtn.textContent = 'Sign In';
        }
    }

    saveUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    loadUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
}