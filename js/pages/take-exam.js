import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";
import { ResultService } from "../services/ResultService.js";
import { ExamResult } from "../models/ExamResult.js";

const authService = new AuthService();
const examService = new ExamService();
const resultService = new ResultService();

const examTitleElement = document.getElementById("examTitle");
const examDescriptionElement = document.getElementById("examDescription");
const examCategoryElement = document.getElementById("examCategory");
const examDurationElement = document.getElementById("examDuration");
const examQuestionCountElement = document.getElementById("examQuestionCount");

const takeExamMessageElement = document.getElementById("takeExamMessage");
const takeExamForm = document.getElementById("takeExamForm");
const examQuestionsElement = document.getElementById("examQuestions");
const examResultElement = document.getElementById("examResult");

const currentUser = authService.getCurrentUser();

const urlParams = new URLSearchParams(window.location.search);
const examId = urlParams.get("id");

let currentExam = null;

if (!currentUser) {
    window.location.href = "login.html";
} else if (!currentUser.isStudent()) {
    window.location.href = "teacher-dashboard.html";
} else if (!examId) {
    showMessage("Missing exam ID in URL.", "danger");
    hideExamForm();
} else {
    initializeTakeExamPage();
}

takeExamForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!currentExam) {
        showMessage("Exam was not loaded.", "danger");
        return;
    }

    if (currentExam.questions.length === 0) {
        showMessage("This exam has no questions.", "danger");
        return;
    }

    const selectedAnswers = getSelectedAnswers();

    if (selectedAnswers.length !== currentExam.questions.length) {
        showMessage("Please answer all questions before submitting.", "danger");
        return;
    }

    const scoreData = calculateScore(selectedAnswers);

    const result = new ExamResult(
        currentUser.id,
        currentUser.fullName,
        currentExam.id,
        currentExam.title,
        scoreData.score,
        scoreData.correctAnswers,
        scoreData.totalQuestions,
        selectedAnswers
    );

    resultService.saveResult(result);

    renderResult(result);

    disableExamForm();
});

function initializeTakeExamPage() {
    currentExam = examService.getExamById(examId);

    if (!currentExam) {
        showMessage("Exam was not found.", "danger");
        hideExamForm();
        return;
    }

    renderExamInfo(currentExam);
    renderQuestions(currentExam);
}

function renderExamInfo(exam) {
    examTitleElement.textContent = exam.title;
    examDescriptionElement.textContent = exam.description || "No description";
    examCategoryElement.textContent = exam.category || "No category";
    examDurationElement.textContent = exam.durationMinutes || 0;
    examQuestionCountElement.textContent = exam.getQuestionCount();
}

function renderQuestions(exam) {
    if (exam.questions.length === 0) {
        examQuestionsElement.innerHTML = `
      <div class="alert alert-warning">
        This exam has no questions yet.
      </div>
    `;

        takeExamForm.querySelector("button[type='submit']").disabled = true;
        return;
    }

    examQuestionsElement.innerHTML = exam.questions.map((question, questionIndex) => `
    <div class="card mb-3">
      <div class="card-header">
        Question ${questionIndex + 1}
      </div>

      <div class="card-body">
        <h5>${question.text}</h5>

        ${question.answers.map((answer, answerIndex) => `
          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              name="question-${questionIndex}"
              id="question-${questionIndex}-answer-${answerIndex}"
              value="${answerIndex}"
            >

            <label
              class="form-check-label"
              for="question-${questionIndex}-answer-${answerIndex}">
              ${answer}
            </label>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function getSelectedAnswers() {
    const selectedAnswers = [];

    currentExam.questions.forEach((question, questionIndex) => {
        const selectedInput = document.querySelector(
            `input[name="question-${questionIndex}"]:checked`
        );

        if (selectedInput) {
            selectedAnswers.push(Number(selectedInput.value));
        }
    });

    return selectedAnswers;
}

function calculateScore(selectedAnswers) {
    let correctAnswers = 0;

    currentExam.questions.forEach((question, questionIndex) => {
        if (selectedAnswers[questionIndex] === question.correctAnswerIndex) {
            correctAnswers++;
        }
    });

    const totalQuestions = currentExam.questions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    return {
        correctAnswers,
        totalQuestions,
        score
    };
}

function renderResult(result) {
    const answerReviewHtml = currentExam.questions.map((question, questionIndex) => {
        const selectedAnswerIndex = result.selectedAnswers[questionIndex];

        return `
      <div class="border rounded p-3 mb-2">
        <h6>Question ${questionIndex + 1}: ${question.text}</h6>

        <ul class="mb-0">
          ${question.answers.map((answer, answerIndex) => {
            const isCorrectAnswer = answerIndex === question.correctAnswerIndex;
            const isSelectedAnswer = answerIndex === selectedAnswerIndex;

            let answerLabel = "";

            if (isCorrectAnswer && isSelectedAnswer) {
                answerLabel = `<strong class="text-success"> Your answer - Correct</strong>`;
            } else if (isCorrectAnswer) {
                answerLabel = `<strong class="text-success"> Correct answer</strong>`;
            } else if (isSelectedAnswer) {
                answerLabel = `<strong class="text-danger"> Your answer</strong>`;
            }

            return `
              <li>
                ${answer}
                ${answerLabel}
              </li>
            `;
        }).join("")}
        </ul>
      </div>
    `;
    }).join("");

    examResultElement.innerHTML = `
    <div class="card">
      <div class="card-header bg-success text-white">
        Exam Result
      </div>

      <div class="card-body">
        <h4>Your Score: ${result.score}</h4>

        <p class="mb-1">
          Correct answers: ${result.correctAnswers}
          out of ${result.totalQuestions}
        </p>

        <p class="mb-1">
          Percentage: ${result.score}%
        </p>

        <p class="mb-1">
          Status:
          <strong>${result.isPassed() ? "Passed" : "Failed"}</strong>
        </p>

        <p class="mb-3 text-muted">
          Submitted at: ${new Date(result.submittedAt).toLocaleString()}
        </p>

        <hr>

        <h5>Answer Review</h5>

        ${answerReviewHtml}
      </div>
    </div>
  `;
}

function disableExamForm() {
    const formElements = takeExamForm.querySelectorAll("input, button");

    formElements.forEach(element => {
        element.disabled = true;
    });
}

function showMessage(message, type) {
    takeExamMessageElement.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;
}

function hideExamForm() {
    takeExamForm.style.display = "none";
}