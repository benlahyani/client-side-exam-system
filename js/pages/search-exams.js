import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";
import { ResultService } from "../services/ResultService.js";

const authService = new AuthService();
const examService = new ExamService();
const resultService = new ResultService();

const searchExamForm = document.getElementById("searchExamForm");
const searchTextInput = document.getElementById("searchText");
const showAllBtn = document.getElementById("showAllBtn");

const examSearchResultsElement = document.getElementById("examSearchResults");
const searchMessageElement = document.getElementById("searchMessage");

const currentUser = authService.getCurrentUser();

if (!currentUser) {
  window.location.href = "login.html";
} else if (!currentUser.isStudent()) {
  window.location.href = "teacher-dashboard.html";
} else {
  renderExams(examService.getAllExams());
}

searchExamForm.addEventListener("submit", event => {
  event.preventDefault();

  const searchText = searchTextInput.value.trim();

  if (!searchText) {
    showMessage("Please enter exam title or access code.", "danger");
    return;
  }

  const exams = examService.getAllExams();

  const filteredExams = exams.filter(exam => exam.matchesSearch(searchText));

  clearMessage();
  renderExams(filteredExams);
});

showAllBtn.addEventListener("click", () => {
  searchTextInput.value = "";
  clearMessage();
  renderExams(examService.getAllExams());
});

function renderExams(exams) {
  if (exams.length === 0) {
    examSearchResultsElement.innerHTML = `
      <p class="text-muted mb-0">
        No exams found.
      </p>
    `;
    return;
  }

  examSearchResultsElement.innerHTML = exams.map(exam => {
    const studentResults = resultService.getResultsByStudentId(currentUser.id);

    const resultsForThisExam = studentResults.filter(result => {
      return result.examId === exam.id;
    });

    const latestResult = resultsForThisExam[resultsForThisExam.length - 1];

    const hasQuestions = exam.getQuestionCount() > 0;
    const wasUpdatedAfterLastAttempt = latestResult && exam.wasUpdatedAfter(latestResult.submittedAt);
    const wasEverUpdated = exam.updatedAt && exam.updatedAt !== exam.createdAt;
    return `
      <div class="border rounded p-3 mb-2">
        <h5>${exam.title}</h5>

        <p class="mb-1">
          <strong>Description:</strong> ${exam.description || "No description"}
        </p>

        <p class="mb-1">
          <strong>Category:</strong> ${exam.category || "No category"}
        </p>

        <p class="mb-1">
          <strong>Access Code:</strong> ${exam.accessCode || "No access code"}
        </p>

        <p class="mb-1">
          <strong>Duration:</strong> ${exam.durationMinutes || 0} minutes
        </p>

        <p class="mb-1">
          <strong>Questions:</strong> ${exam.getQuestionCount()}
        </p>

        ${wasEverUpdated ? `
          <p class="mb-1 text-muted">
            Last updated: ${new Date(exam.updatedAt).toLocaleString()}
          </p>
        ` : ""}

        ${latestResult ? `
          <p class="mb-3 text-success">
            You already completed this exam.
            Last score: <strong>${latestResult.score}%</strong>
          </p>
        ` : `
          <p class="mb-3 text-muted">
            You have not completed this exam yet.
          </p>
        `}

        ${wasUpdatedAfterLastAttempt ? `
          <div class="alert alert-warning py-2">
            This exam was updated after your last attempt.
            Your previous score may refer to an older version.
          </div>
        ` : ""}

        ${hasQuestions ? `
          <a href="take-exam.html?id=${exam.id}" class="btn btn-success btn-sm">
            ${latestResult ? "Retake Exam" : "Start Exam"}
          </a>
        ` : `
          <button class="btn btn-secondary btn-sm" disabled>
            No Questions Yet
          </button>
        `}
      </div>
    `;
  }).join("");
}

function showMessage(message, type) {
  searchMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}

function clearMessage() {
  searchMessageElement.innerHTML = "";
}