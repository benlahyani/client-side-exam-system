import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";
import { Exam } from "../models/Exam.js";

const authService = new AuthService();
const examService = new ExamService();

const teacherNameElement = document.getElementById("teacherName");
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

      <a href="exam-details.html?id=${exam.id}" class="btn btn-primary btn-sm">
        Manage Exam
      </a>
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