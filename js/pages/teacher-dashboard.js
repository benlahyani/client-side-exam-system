import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";
import { Exam } from "../models/Exam.js";

const authService = new AuthService();
const examService = new ExamService();

const teacherNameElement = document.getElementById("teacherName");
const teacherDashboardMessageElement = document.getElementById("teacherDashboardMessage");
const teacherExamListElement = document.getElementById("teacherExamList");
const logoutBtn = document.getElementById("logoutBtn");

const createExamForm = document.getElementById("createExamForm");
const examTitleInput = document.getElementById("examTitle");
const examDescriptionInput = document.getElementById("examDescription");
const examCategoryInput = document.getElementById("examCategory");
const examAccessCodeInput = document.getElementById("examAccessCode");
const examDurationInput = document.getElementById("examDuration");
const createExamMessageElement = document.getElementById("createExamMessage");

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

createExamForm.addEventListener("submit", event => {
  event.preventDefault();

  const title = examTitleInput.value.trim();
  const description = examDescriptionInput.value.trim();
  const category = examCategoryInput.value.trim();
  const accessCode = examAccessCodeInput.value.trim();
  const durationMinutes = Number(examDurationInput.value);

  if (!title || !accessCode) {
    showCreateExamMessage("Exam title and access code are required.", "danger");
    return;
  }

  const newExam = new Exam(
    title,
    currentUser.id,
    description,
    category,
    accessCode,
    durationMinutes
  );

  examService.saveExam(newExam);

  createExamForm.reset();

  showCreateExamMessage("Exam created successfully.", "success");
  clearDashboardMessage();

  renderTeacherExams();
});

teacherExamListElement.addEventListener("click", event => {
  if (!event.target.classList.contains("delete-exam-btn")) {
    return;
  }

  const examId = event.target.dataset.examId;

  const exam = examService.getExamById(examId);

  if (!exam) {
    showDashboardMessage("Exam was not found.", "danger");
    return;
  }

  if (!exam.belongsToTeacher(currentUser.id)) {
    showDashboardMessage("You are not allowed to delete this exam.", "danger");
    return;
  }

  const isConfirmed = confirm(`Are you sure you want to delete "${exam.title}"?`);

  if (!isConfirmed) {
    return;
  }

  examService.deleteExam(exam.id);

  showDashboardMessage("Exam deleted successfully.", "success");
  clearCreateExamMessage();

  renderTeacherExams();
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
        <strong>Description:</strong> ${exam.description || "No description"}
      </p>

      <p class="mb-1">
        <strong>Category:</strong> ${exam.category || "No category"}
      </p>

      <p class="mb-1">
        <strong>Access Code:</strong> ${exam.accessCode}
      </p>

      <p class="mb-1">
        <strong>Duration:</strong> ${exam.durationMinutes || 0} minutes
      </p>

      <p class="mb-1">
        <strong>Questions:</strong> ${exam.getQuestionCount()}
      </p>

      <p class="text-muted">
        Created at: ${new Date(exam.createdAt).toLocaleString()}
      </p>

      <div class="d-flex gap-2">
        <a href="exam-details.html?id=${exam.id}" class="btn btn-primary btn-sm">
          Manage Exam
        </a>

        <button
          type="button"
          class="btn btn-danger btn-sm delete-exam-btn"
          data-exam-id="${exam.id}">
          Delete
        </button>
      </div>
    </div>
  `).join("");
}

function showCreateExamMessage(message, type) {
  createExamMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}

function showDashboardMessage(message, type) {
  teacherDashboardMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}

function clearCreateExamMessage() {
  createExamMessageElement.innerHTML = "";
}

function clearDashboardMessage() {
  teacherDashboardMessageElement.innerHTML = "";
}