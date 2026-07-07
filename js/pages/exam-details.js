import { AuthService } from "../services/AuthService.js";
import { ExamService } from "../services/ExamService.js";
import { ResultService } from "../services/ResultService.js";
import { Question } from "../models/Question.js";

const authService = new AuthService();
const examService = new ExamService();
const resultService = new ResultService();

const examDetailsMessageElement = document.getElementById("examDetailsMessage");

const examIdElement = document.getElementById("examId");
const examTitleElement = document.getElementById("examTitle");
const examDescriptionElement = document.getElementById("examDescription");
const examCategoryElement = document.getElementById("examCategory");
const examAccessCodeElement = document.getElementById("examAccessCode");
const examDurationElement = document.getElementById("examDuration");
const examQuestionCountElement = document.getElementById("examQuestionCount");

const questionListElement = document.getElementById("questionList");
const examResultsListElement = document.getElementById("examResultsList");

const addQuestionForm = document.getElementById("addQuestionForm");
const questionTextInput = document.getElementById("questionText");
const answer1Input = document.getElementById("answer1");
const answer2Input = document.getElementById("answer2");
const answer3Input = document.getElementById("answer3");
const answer4Input = document.getElementById("answer4");
const correctAnswerInput = document.getElementById("correctAnswer");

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

addQuestionForm.addEventListener("submit", event => {
  event.preventDefault();

  const exam = examService.getExamById(examId);

  if (!exam) {
    showMessage("Exam was not found.", "danger");
    return;
  }

  if (!exam.belongsToTeacher(currentUser.id)) {
    showMessage("You are not allowed to manage this exam.", "danger");
    return;
  }

  const questionText = questionTextInput.value.trim();

  const answers = [
    answer1Input.value.trim(),
    answer2Input.value.trim(),
    answer3Input.value.trim(),
    answer4Input.value.trim()
  ];

  const correctAnswerNumber = Number(correctAnswerInput.value);

  if (!questionText || answers.some(answer => !answer)) {
    showMessage("Please fill in the question and all answers.", "danger");
    return;
  }

  if (correctAnswerNumber < 1 || correctAnswerNumber > 4) {
    showMessage("Correct answer must be a number between 1 and 4.", "danger");
    return;
  }

  const correctAnswerIndex = correctAnswerNumber - 1;

  const question = new Question(
    questionText,
    answers,
    correctAnswerIndex
  );

  exam.addQuestion(question);

  examService.updateExam(exam);

  addQuestionForm.reset();

  showMessage("Question added successfully.", "success");

  renderExamDetails(exam);
  renderQuestionList(exam);
  renderExamResults(exam);
});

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
  renderExamResults(exam);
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
        ${question.answers.map((answer, answerIndex) => `
          <li>
            ${answer}
            ${answerIndex === question.correctAnswerIndex ? "<strong> Correct</strong>" : ""}
          </li>
        `).join("")}
      </ol>
    </div>
  `).join("");
}

function renderExamResults(exam) {
  const results = resultService.getResultsByExamId(exam.id);

  if (results.length === 0) {
    examResultsListElement.innerHTML = `
      <p class="text-muted mb-0">
        No students have completed this exam yet.
      </p>
    `;
    return;
  }

  examResultsListElement.innerHTML = results.map(result => `
    <div class="border rounded p-3 mb-2">
      <h5>${result.studentName}</h5>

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