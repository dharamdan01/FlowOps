// Get DOM elements by their IDs
const name = document.getElementById('name');
const email = document.getElementById('email');
const password = document.getElementById('password');
const message = document.getElementById('alert');
const serverMessage = document.getElementById('server-message');
const createAccount = document.getElementById('create-account');

// Event listener for "Create Account" button click
createAccount.addEventListener('click', (e) => {

  // Check if the button type is 'button'
  if (createAccount.type == 'button') {
    e.preventDefault(); // Prevent default form submission

    // Check if any field is empty
    if (name.value == '' || email.value == '' || password.value == '') {
      alertMessage('all fields is required');
    } else {
      // Validate the inputs
      if (isUsernameValid(name)) {
        alertMessage('name is incorrect');
      } else if (isEmailValid(email)) {
        alertMessage('email is incorrect');
      } else if (isPasswordValid(password)) {
        alertMessage('password is incorrect');
      } else {
        // If all validations pass, hide the alert and submit form after 1s
        message.style.display = 'none';
        setTimeout(() => {
          createAccount.setAttribute('type', 'submit');
          createAccount.click();
        }, 1000);
      }
    }
  }
});

// Automatically hide server message after 2.5 seconds if it exists
if (serverMessage) {
  setTimeout(() => {
    serverMessage.style.display = 'none';
  }, 2500);
}

/**
 * Validate the username
 * Conditions:
 * - Minimum 6 characters
 * - Starts with a letter
 * - No forbidden characters
 * - Contains lowercase letters
 * - Contains uppercase letters
 */
function isUsernameValid(name) {
  if (
    name.value.length < 6 ||
    !isNameStartingWithLetter(name.value) ||
    (returnValue(name.value) || name.value.includes("@")) ||
    !smallCaseValidation(name.value) ||
    upperCaseValidation(name.value)
  ) {
    return true; // Invalid
  } else return false; // Valid
}

/**
 * Validate the email
 * Conditions:
 * - Minimum 16 characters
 * - Starts with a letter
 * - No forbidden characters
 * - Contains lowercase and uppercase letters
 * - Must include "@gmail.com"
 * - No spaces
 */
function isEmailValid(email) {
  if (
    email.value.length < 16 ||
    !isNameStartingWithLetter(email.value) ||
    returnValue(email.value) ||
    !smallCaseValidation(email.value) ||
    upperCaseValidation(email.value) ||
    !email.value.includes("@gmail.com") ||
    email.value.includes(" ")
  ) {
    return true; // Invalid
  } else return false; // Valid
}

/**
 * Validate the password
 * Conditions:
 * - Minimum 8 characters
 * - Must include "@" or forbidden character
 * - Contains lowercase letters
 * - Contains uppercase letters
 * - Contains numbers
 */
function isPasswordValid(password) {
  if (
    password.value.length < 8 ||
    (!password.value.includes("@") && !returnValue(password.value)) ||
    !smallCaseValidation(password.value) ||
    !upperCaseValidation(password.value) ||
    !numberValidation(password.value)
  ) {
    return true; // Invalid
  } else return false; // Valid
}

/**
 * Check if a string contains forbidden characters
 */
function returnValue(str) {
  const forbidden = [
    "!", "#", "$", "%", "^", "&", "*",
    "(", ")", "_", "+", "-", "=", "{", "}",
    "[", "]", "|", "\\", ":", ";", "\"", "'",
    "<", ">", ",", "?", "/", "~"
  ];
  return forbidden.some(char => str.includes(char));
}

/**
 * Check if the string starts with a lowercase letter
 */
function isNameStartingWithLetter(str) {
  const abc = [
    'a','b','c','d','e','f','g','h','i','j',
    'k','l','m','n','o','p','q','r','s','t',
    'u','v','w','x','y','z'
  ];
  return abc.some(char => str.startsWith(char));
}

/**
 * Check if the string contains at least one lowercase letter
 */
function smallCaseValidation(str) {
  const abc = [
    'a','b','c','d','e','f','g','h','i','j',
    'k','l','m','n','o','p','q','r','s','t',
    'u','v','w','x','y','z'
  ];
  return abc.some(char => str.includes(char));
}

/**
 * Check if the string contains at least one uppercase letter
 */
function upperCaseValidation(str) {
  const ABC = [
    'A','B','C','D','E','F','G','H','I','J',
    'K','L','M','N','O','P','Q','R','S','T',
    'U','V','W','X','Y','Z'
  ];
  return ABC.some(char => str.includes(char));
}

/**
 * Check if the string contains at least one number
 */
function numberValidation(str) {
  const numbers = ['0','1','2','3','4','5','6','7','8','9'];
  return numbers.some(char => str.includes(char));
}

/**
 * Display an alert message for 2 seconds
 */
function alertMessage(str) {
  message.style.display = 'block';
  message.innerText = str;
  setTimeout(() => {
    message.style.display = 'none';
  }, 2000);
}
