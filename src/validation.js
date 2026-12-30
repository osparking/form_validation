// Create an Object for each Field
const form = document.getElementById("signupForm");
const nameInput = document.getElementById("name");
const nameStatus = document.getElementById("nameStatus");
const emailInput = document.getElementById("email");
const emailStatus = document.getElementById("emailStatus");
const passInput = document.getElementById("password");
const passStatus = document.getElementById("passwordStatus");
const passwordStrength = document.getElementById("passwordStrength");
const confirmInput = document.getElementById("confirm");
const confirmStatus = document.getElementById("confirmStatus");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const result = document.getElementById("result");
const submitBtn = document.getElementById("submitBtn");
let isNameValid = false;
let isEmailValid = false;
let isPasswordValid = false;
let isConfirmValid = false;

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passInput.addEventListener("input", validatePassword);
confirmInput.addEventListener("input", validateConfirm);

form.addEventListener("input", () => {
  submitBtn.disabled = !isFormValid();
});

// Function to Display Error
function showError(el, message) {
  el.innerHTML = message;
}

// Function to Clear the Error
function clearError(el) {
  el.innerHTML = "";
}

// Function to Validate Password
function validatePassword() {
  let value = passInput.value;
  if (value.length < 8) {
    showError(passError, "Password must be at least 8 characters.");
    passStatus.classList.remove("visible");
    isPasswordValid = false;
    return false;
  }
  if (!(/[0-9]/.test(value))) {
    showError(passError, "비밀번호는 숫자를 포함해야 합니다.");
    passStatus.classList.remove("visible");
    isPasswordValid = false;
    return false;
  }
  clearError(passError);
  passStatus.classList.add("visible");
  if (value.length === 9) {
    passwordStrength.textContent = "보통";
    passwordStrength.style.color = "orange";
  } else if (value.length >= 10) {
    passwordStrength.textContent = "강함";
    passwordStrength.style.color = "green";
  } else {
    passwordStrength.textContent = "약함";
    passwordStrength.style.color = "red";
  }
  isPasswordValid = true;
  return true;
}

// Function to Validate Confirm
function validateConfirm() {
  let pass = passInput.value;
  let confirm = confirmInput.value;
  if (confirm === "") {
    showError(confirmError, "Please confirm your password.");
    confirmStatus.classList.remove("visible");
    isConfirmValid = false;
    return false;
  }
  if (confirm !== pass) {
    showError(confirmError, "Passwords do not match.");
    confirmStatus.classList.remove("visible");
    isConfirmValid = false;
    return false;
  }
  clearError(confirmError);
  confirmStatus.classList.add("visible");
  isConfirmValid = true;
  return true;
}

// Function to Validate Form
export function validateForm() {
  let okName = validateName();
  let okEmail = validateEmail();
  let okPass = validatePassword();
  let okConfirm = validateConfirm();
  return okName && okEmail && okPass && okConfirm;
}

// Function to Validate Email
function validateEmail() {
  let value = emailInput.value.trim();
  if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    showError(emailError, "Enter a valid email address.");
    emailStatus.classList.remove("visible");
    isEmailValid = false;
    return false;
  }
  clearError(emailError);
  emailStatus.classList.add("visible");
  isEmailValid = true;
  return true;
}

// Function to Validate Name
function validateName() {
  let value = nameInput.value.trim();
  if (value.length < 2) {
    showError(nameError, "이름은 최소 2자 이상이어야 합니다.");
    nameStatus.classList.remove("visible");
    isNameValid = false;
    return false;
  }
  clearError(nameError);
  nameStatus.classList.add("visible");
  isNameValid = true;
  return true;
}

// Prevent Default Reloading
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear Result
  result.innerHTML = "";

  // Validate Form
  if (validateForm()) {
    result.innerHTML = "Form is valid!";
    result.className = "ok";
  } else {
    result.innerHTML = "Please fix the errors.";
    result.className = "error";
  }
});

export function isFormValid() {
  return isNameValid && isEmailValid && isPasswordValid && isConfirmValid;
}

submitBtn.disabled = !isFormValid();