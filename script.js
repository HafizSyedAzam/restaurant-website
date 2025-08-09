document.addEventListener('DOMContentLoaded', function () {
    // Get DOM elements
    const registerBtn = document.getElementById('registerBtn');
    const loginBtn = document.getElementById('loginBtn');
    const popup = document.getElementById('popup');
    const closePopup = document.getElementById('closePopup');

    // Forms inside the popup
    const registrationPopup = document.getElementById('registrationPopup');
    const loginPopup = document.getElementById('loginPopup');
    const registrationForm = document.getElementById('registrationForm');
    const loginForm = document.getElementById('loginForm');

    // Function to show a specific popup
    function showPopup(popupId) {
        // First, hide all forms
        registrationPopup.style.display = 'none';
        loginPopup.style.display = 'none';

        // Then, show the requested form
        document.getElementById(popupId).style.display = 'block';

        // Display the main popup container
        popup.style.display = 'flex';
        setTimeout(() => popup.classList.add('active'), 10);
    }

    // Function to close the popup
    function closeThePopup() {
        popup.classList.remove('active');
        setTimeout(() => popup.style.display = 'none', 300);
    }

    // Check if user is already registered in localStorage and update button visibility
    function updateAuthButtons() {
        if (localStorage.getItem('isUserRegistered') === 'true') {
            registerBtn.style.display = 'none';
            loginBtn.style.display = 'inline-block';
        } else {
            registerBtn.style.display = 'inline-block';
            loginBtn.style.display = 'none';
        }
    }

    // Initial call to set button state on page load
    updateAuthButtons();

    // Event listeners for opening popups
    registerBtn.addEventListener('click', () => {
        showPopup('registrationPopup');
    });

    loginBtn.addEventListener('click', () => {
        showPopup('loginPopup');
    });

    // Event listener for closing popup
    closePopup.addEventListener('click', closeThePopup);

    // Event listener for registration form submission
    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent default form submission

        // Get form values using the new IDs
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        // Save data to localStorage
        localStorage.setItem('username', username);
        localStorage.setItem('email', email);
        localStorage.setItem('isUserRegistered', 'true');

        // Update buttons and close popup
        updateAuthButtons();
        closeThePopup();

        // Show a success message
        alert('Registration successful! You can now log in with your username.');

        // Reset the form
        registrationForm.reset();
    });

    // Event listener for login form submission
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent default form submission

        const enteredUsername = document.getElementById('login-username').value;
        const enteredPassword = document.getElementById('login-password').value;

        const storedUsername = localStorage.getItem('username');
        const storedPassword = 'your_stored_password_logic_here'; // You'll need to store and retrieve the password securely

        // Simple check (you'd use a more secure method in a real app)
        if (enteredUsername === storedUsername /*&& enteredPassword === storedPassword*/) {
            alert('Login successful! Welcome back.');
            closeThePopup();
        } else {
            alert('Invalid username or password. Please try again.');
        }

        // Reset the form
        loginForm.reset();
    });
});