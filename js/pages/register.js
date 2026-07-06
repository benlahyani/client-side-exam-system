import { AuthService } from "../services/AuthService.js";

const authService = new AuthService();

const registerForm = document.getElementById("registerForm");

const fullNameInput = document.getElementById("fullName");
const userIdInput = document.getElementById("userId");
const passwordInput = document.getElementById("password");
const roleInput = document.getElementById("role");

const registerMessageElement = document.getElementById("registerMessage");

registerForm.addEventListener("submit", event => {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const userId = userIdInput.value.trim();
  const password = passwordInput.value.trim();
  const role = roleInput.value;

  if (!fullName || !userId || !password || !role) {
    showMessage("Please fill in all fields.", "danger");
    return;
  }

  try {
    authService.register(fullName, userId, password, role);

    showMessage("User registered successfully.", "success");

    registerForm.reset();
  } catch (error) {
    showMessage(error.message, "danger");
  }
});

function showMessage(message, type) {
  registerMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}