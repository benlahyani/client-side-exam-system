import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";

const authService = new AuthService();
const examService = new ExamService();

const teacherNameElement = document.getElementById("teacherName");
const teacherExamListElement = document.getElementById("teacherExamList");
const logoutBtn = document.getElementById("logoutBtn");

const currentUser = authService.getCurrentUser();

if (!currentUser) {
  window.location.href = "login.html";
} else if (!currentUser.isTeacher()) {
  window.location.href = "student-dashboard.html";
} else {
  initializeTeacherDashboard();
}

logoutBtn.addEventListener("click", () => {
  authService.logout();
  window.location.href = "login.html";
});

function initializeTeacherDashboard() {
  teacherNameElement.textContent = currentUser.fullName;

  renderTeacherExams();
}

function renderTeacherExams() {
  const exams = examService.getExamsByTeacherId(currentUser.id);

  if (exams.length === 0) {
    teacherExamListElement.innerHTML = `
      <p class="text-muted mb-0">
        You have not created any exams yet.
      </p>
    `;
    return;
  }

  teacherExamListElement.innerHTML = exams.map(exam => `
    <div class="border rounded p-3 mb-2">
      <h5>${exam.title}</h5>

      <p class="mb-1">
        Questions: ${exam.getQuestionCount()}
      </p>

      <p class="mb-0 text-muted">
        Created at: ${new Date(exam.createdAt).toLocaleString()}
      </p>
    </div>
  `).join("");
}