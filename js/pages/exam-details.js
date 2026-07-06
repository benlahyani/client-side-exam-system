import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";

const authService = new AuthService();
const examService = new ExamService();

const examDetailsMessageElement = document.getElementById("examDetailsMessage");

const examIdElement = document.getElementById("examId");
const examTitleElement = document.getElementById("examTitle");
const examDescriptionElement = document.getElementById("examDescription");
const examCategoryElement = document.getElementById("examCategory");
const examAccessCodeElement = document.getElementById("examAccessCode");
const examDurationElement = document.getElementById("examDuration");
const examQuestionCountElement = document.getElementById("examQuestionCount");

const questionListElement = document.getElementById("questionList");

const currentUser = authService.getCurrentUser();

const urlParams = new URLSearchParams(window.location.search);
const examId = urlParams.get("id");

if (!currentUser) {
  window.location.href = "login.html";
} else if (!currentUser.isTeacher()) {
  window.location.href = "student-dashboard.html";
} else if (!examId) {
  showMessage("Missing exam ID in URL.", "danger");
} else {
  initializeExamDetailsPage();
}

function initializeExamDetailsPage() {
  const exam = examService.getExamById(examId);

  if (!exam) {
    showMessage("Exam was not found.", "danger");
    return;
  }

  if (!exam.belongsToTeacher(currentUser.id)) {
    showMessage("You are not allowed to manage this exam.", "danger");
    return;
  }

  renderExamDetails(exam);
  renderQuestionList(exam);
}

function renderExamDetails(exam) {
  examIdElement.textContent = exam.id;
  examTitleElement.textContent = exam.title;
  examDescriptionElement.textContent = exam.description || "No description";
  examCategoryElement.textContent = exam.category || "No category";
  examAccessCodeElement.textContent = exam.accessCode || "No access code";
  examDurationElement.textContent = exam.durationMinutes || 0;
  examQuestionCountElement.textContent = exam.getQuestionCount();
}

function renderQuestionList(exam) {
  if (exam.questions.length === 0) {
    questionListElement.innerHTML = `
      <p class="text-muted mb-0">
        This exam does not have questions yet.
      </p>
    `;
    return;
  }

  questionListElement.innerHTML = exam.questions.map((question, index) => `
    <div class="border rounded p-3 mb-2">
      <h5>Question ${index + 1}</h5>

      <p>${question.text}</p>

      <ol>
        ${question.answers.map(answer => `
          <li>${answer}</li>
        `).join("")}
      </ol>

      <p class="mb-0">
        <strong>Correct Answer:</strong>
        ${question.correctAnswerIndex + 1}
      </p>
    </div>
  `).join("");
}

function showMessage(message, type) {
  examDetailsMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}