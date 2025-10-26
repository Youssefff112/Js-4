// Array to store user data
let users = JSON.parse(localStorage.getItem('users')) || [];

// Check if user is already logged in
window.addEventListener('load', function() {
    var currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showHomePage();
    } else {
        showPage('login');
    }
});

// Toggle between signup and signin pages
function togglePage(page) {
    if (page === 'login') {
        showPage('login');
        clearAlerts();
        clearSigninInputs();
    } else if (page === 'signup') {
        showPage('signup');
        clearAlerts();
        clearSignupInputs();
    }
}

// Clear alert messages
function clearAlerts() {
    var signupAlert = document.getElementById('signupAlert');
    var signinAlert = document.getElementById('signinAlert');
    
    signupAlert.classList.add('d-none');
    signinAlert.classList.add('d-none');
}

// Clear signup inputs
function clearSignupInputs() {
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
}

// Clear signin inputs
function clearSigninInputs() {
    document.getElementById('signinEmail').value = '';
    document.getElementById('signinPassword').value = '';
}

// Validate email using Regex
function isValidEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password using Regex
// Password must contain at least one uppercase letter, one lowercase letter, one digit, and be at least 6 characters
function isValidPassword(password) {
    var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
}

// Sign Up Function
function signUp() {
    var name = document.getElementById('signupName').value.trim();
    var email = document.getElementById('signupEmail').value.trim();
    var password = document.getElementById('signupPassword').value.trim();
    var alert = document.getElementById('signupAlert');
    
    // Clear previous alert
    alert.classList.add('d-none');
    alert.innerHTML = '';
    
    // Validation checks
    if (!name) {
        showAlert(alert, 'danger', ' Please enter your name');
        return;
    }
    
    if (!email) {
        showAlert(alert, 'danger', ' Please enter your email');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert(alert, 'danger', ' Invalid email. Please enter a valid email');
        return;
    }
    
    if (!password) {
        showAlert(alert, 'danger', ' Please enter a password');
        return;
    }
    
    if (!isValidPassword(password)) {
        showAlert(alert, 'danger', ' Password must be at least 6 characters and contain at least one uppercase letter, one lowercase letter, and one digit (e.g., Password1)');
        return;
    }
    
    // Check if email already exists
    if (users.some(user => user.email === email)) {
        showAlert(alert, 'danger', ' This email is already registered. Please try another email');
        return;
    }
    
    // Add user to array
    users.push({
        name: name,
        email: email,
        password: password
    });
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message
    showAlert(alert, 'success', ' Account created successfully! Redirecting to login...');
    
    // Clear inputs
    clearSignupInputs();
    
    // Redirect to signin
    setTimeout(() => {
        togglePage('login');
    }, 1500);
}

// Sign In Function
function signIn() {
    var email = document.getElementById('signinEmail').value.trim();
    var password = document.getElementById('signinPassword').value.trim();
    var alert = document.getElementById('signinAlert');
    
    // Clear previous alert
    alert.classList.add('d-none');
    alert.innerHTML = '';
    
    // Validation checks
    if (!email) {
        showAlert(alert, 'danger', '❌ Please enter your email');
        return;
    }
    
    if (!password) {
        showAlert(alert, 'danger', '❌ Please enter your password');
        return;
    }
    
    // Find user
    var user = users.find(u => u.email === email);
    
    if (!user) {
        showAlert(alert, 'danger', '❌ Email not found. Please check your email or create an account');
        return;
    }
    
    if (user.password !== password) {
        showAlert(alert, 'danger', '❌ Incorrect password. Please try again');
        return;
    }
    
    // Show success message
    showAlert(alert, 'success', '✅ Login successful! Redirecting...');
    
    // Save current user
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Clear inputs
    clearSigninInputs();
    
    // Redirect to home
    setTimeout(() => {
        showHomePage();
    }, 1500);
}

// Show Alert Function
function showAlert(element, type, message) {
    element.className = `alert alert-${type}`;
    element.textContent = message;
    element.classList.remove('d-none');
}

// Show Home Page
function showHomePage() {
    var currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        return;
    }
    
    showPage('home');
    document.getElementById('userWelcome').textContent = currentUser.name;
}

// Show specific page
function showPage(pageType) {
    var signupPage = document.getElementById('signupPage');
    var signinPage = document.getElementById('signinPage');
    var homePage = document.getElementById('homePage');
    
    // Hide all pages
    signupPage.classList.add('d-none');
    signinPage.classList.add('d-none');
    homePage.classList.add('d-none');
    
    // Show requested page
    if (pageType === 'signup') {
        signupPage.classList.remove('d-none');
    } else if (pageType === 'login') {
        signinPage.classList.remove('d-none');
    } else if (pageType === 'home') {
        homePage.classList.remove('d-none');
    }
}

// Log Out Function
function logOut() {
    localStorage.removeItem('currentUser');
    showPage('login');
    clearSignupInputs();
    clearSigninInputs();
    clearAlerts();
}

// Prevent direct access to home page
function checkAuth() {
    var currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        showPage('login');
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Sign Up page listeners
    document.getElementById('signupBtn').addEventListener('click', signUp);
    document.getElementById('toSignin').addEventListener('click', function(e) {
        e.preventDefault();
        togglePage('login');
    });
    
    // Sign In page listeners
    document.getElementById('signinBtn').addEventListener('click', signIn);
    document.getElementById('toSignup').addEventListener('click', function(e) {
        e.preventDefault();
        togglePage('signup');
    });
    
    // Home page listeners
    document.getElementById('logoutBtn').addEventListener('click', logOut);
});