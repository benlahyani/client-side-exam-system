import { AuthService } from "../services/AuthService.js";

const authService = new AuthService();

const loginForm = document.getElementById("loginForm");

const userIdInput = document.getElementById("userId");
const passwordInput = document.getElementById("password");

const loginMessageElement = document.getElementById("loginMessage");

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const userId = userIdInput.value.trim();
  const password = passwordInput.value.trim();

  if (!userId || !password) {
    showMessage("Please fill in all fields.", "danger");
    return;
  }

  try {
    const user = authService.login(userId, password);

    showMessage("Login successful. Redirecting...", "success");

    setTimeout(() => {
      if (user.isTeacher()) {
        window.location.href = "teacher-dashboard.html";
      } else if (user.isStudent()) {
        window.location.href = "student-dashboard.html";
      }
    }, 700);

  } catch (error) {
    showMessage(error.message, "danger");
  }
});

function showMessage(message, type) {
  loginMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}