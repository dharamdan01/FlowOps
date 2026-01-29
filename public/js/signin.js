// Get references to DOM elements
const showPassword = document.getElementById('show-password'); // Checkbox to toggle password visibility
const remember = document.getElementById('remember'); // Checkbox for "Remember Me" option
const alertMessage = document.getElementById('alert-message'); // Alert message element
const form = document.querySelector('#form'); // The login/signin form

// ------------------------------
// Show Password Functionality
// ------------------------------
showPassword.addEventListener('change', function() {
  const passwordInput = document.getElementById('password-input'); // Password input field
  // Toggle the password input type between 'text' and 'password'
  if (showPassword.checked) {
    passwordInput.type = 'text';
  } else {
    passwordInput.type = 'password';
  }
});

// ------------------------------
// Remember Me Functionality
// ------------------------------
remember.addEventListener('change', (e) => {
  // If "Remember Me" is unchecked, set form action to '/user/signin/false'
  if (!e.target.checked) {
    form.setAttribute('action', "/user/signin/false");
  } 
  // If "Remember Me" is checked, set form action to '/user/signin/true'
  else {
    form.setAttribute('action', "/user/signin/true");
  }
});

// ------------------------------
// Auto-hide Alert Message
// ------------------------------
if (alertMessage) {
  // Hide the alert message after 2 seconds (2000 milliseconds)
  setTimeout(() => {
    alertMessage.style.display = 'none';
  }, 2000);
}
