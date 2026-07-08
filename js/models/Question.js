// Question model represents one multiple-choice question.
// Each question has four answers and one correct answer index.

export class Question {
  constructor(text, answers, correctAnswerIndex) {
    this.id = crypto.randomUUID();
    this.text = text;
    this.answers = answers;
    this.correctAnswerIndex = correctAnswerIndex;
  }

  isCorrect(userAnswerIndex) {
    return userAnswerIndex === this.correctAnswerIndex;
  }
}