import { AuthService } from "../services/AuthService.js";
import { ResultService } from "../services/ResultService.js";
import { ExamService } from "../services/ExamService.js";

const authService = new AuthService();
const resultService = new ResultService();
const examService = new ExamService();

const studentNameElement = document.getElementById("studentName");
const completedExamsCountElement = document.getElementById("completedExamsCount");
const averageScoreElement = document.getElementById("averageScore");
const studentResultsListElement = document.getElementById("studentResultsList");
const logoutBtn = document.getElementById("logoutBtn");

const currentUser = authService.getCurrentUser();

// Protect the page: only logged-in students can access it
if (!currentUser) {
  window.location.href = "login.html";
} else if (!currentUser.isStudent()) {
  window.location.href = "teacher-dashboard.html";
} else {
  initializeStudentDashboard();
}

logoutBtn.addEventListener("click", () => {
  authService.logout();
  window.location.href = "login.html";
});

function initializeStudentDashboard() {
  studentNameElement.textContent = currentUser.fullName;

  renderStudentStats();
  renderStudentResults();
}

function renderStudentStats() {
  const results = resultService.getResultsByStudentId(currentUser.id);
  const averageScore = resultService.getAverageScoreByStudentId(currentUser.id);

  completedExamsCountElement.textContent = results.length;
  averageScoreElement.textContent = averageScore;
}

function renderStudentResults() {
  const results = resultService.getResultsByStudentId(currentUser.id);

  if (results.length === 0) {
    studentResultsListElement.innerHTML = `
      <p class="text-muted mb-0">
        You have not completed any exams yet.
      </p>
    `;
    return;
  }

  studentResultsListElement.innerHTML = results.map(result => {
  const exam = examService.getExamById(result.examId);
  const examChangedAfterSubmission = exam && exam.wasUpdatedAfter(result.submittedAt);

  return `
    <div class="border rounded p-3 mb-2">
      <h5>${result.examTitle}</h5>

      <p class="mb-1">
        <strong>Score:</strong> ${result.score}%
      </p>

      <p class="mb-1">
        <strong>Correct Answers:</strong>
        ${result.correctAnswers} out of ${result.totalQuestions}
      </p>

      <p class="mb-1">
        <strong>Status:</strong>
        ${result.isPassed() ? "Passed" : "Failed"}
      </p>

      <p class="mb-0 text-muted">
        Submitted at: ${new Date(result.submittedAt).toLocaleString()}
      </p>

      ${examChangedAfterSubmission ? `
          <div class="alert alert-warning mt-2 mb-0 py-2">
            This exam was updated after this submission.
           This score may belong to an older version.
          </div>
        ` : ""}
    </div>
    `;
}).join("");
}