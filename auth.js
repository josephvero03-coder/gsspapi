const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const USER_KEY = "beanBrewDemoUser";
const SESSION_KEY = "beanBrewDemoSession";

function readDemoUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

function showMessage(element, message, isError = true) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("success", !isError);
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const signupForm = document.querySelector("#signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#signup-name").value.trim();
    const email = document.querySelector("#signup-email").value.trim().toLowerCase();
    const password = document.querySelector("#signup-password").value;
    const confirmPassword = document.querySelector("#signup-confirm-password").value;
    const message = document.querySelector("#signup-message");

    if (!name) return showMessage(message, "Please enter your name.");
    if (!validEmail(email)) return showMessage(message, "Please enter a valid email address.");
    if (password.length < 8) return showMessage(message, "Your password must be at least 8 characters.");
    if (password !== confirmPassword) return showMessage(message, "Your passwords do not match.");

    // Demo only: never store the password. A real shop needs a secure
    // sign-in service to create and protect customer accounts.
    localStorage.setItem(USER_KEY, JSON.stringify({ name, email }));
    localStorage.setItem(SESSION_KEY, "signed-in");
    showMessage(message, "Account created. Taking you back to the shop…", false);
    window.setTimeout(() => { window.location.href = "index.html"; }, 700);
  });
}

const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.querySelector("#login-email").value.trim().toLowerCase();
    const password = document.querySelector("#login-password").value;
    const message = document.querySelector("#login-message");
    const user = readDemoUser();

    if (!validEmail(email)) return showMessage(message, "Please enter a valid email address.");
    if (password.length < 8) return showMessage(message, "Your password must be at least 8 characters.");
    if (!user) return showMessage(message, "No demo account was found on this device. Please sign up first.");
    if (user.email !== email) return showMessage(message, "That email does not match the demo account on this device.");

    localStorage.setItem(SESSION_KEY, "signed-in");
    showMessage(message, `Welcome back, ${user.name}. Taking you back to the shop…`, false);
    window.setTimeout(() => { window.location.href = "index.html"; }, 700);
  });
}
