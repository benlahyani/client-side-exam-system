// ExamResult model represents one submitted exam result.
// It stores the student, exam, selected answers, score, and submission date.

export class ExamResult {
  constructor(studentId, studentName, examId, examTitle, score, correctAnswers, totalQuestions, selectedAnswers = []) {
    this.id = crypto.randomUUID();
    this.studentId = studentId;
    this.studentName = studentName;
    this.examId = examId;
    this.examTitle = examTitle;
    this.score = score;
    this.correctAnswers = correctAnswers;
    this.totalQuestions = totalQuestions;
    this.selectedAnswers = selectedAnswers;
    this.submittedAt = new Date().toISOString();
  }

  // Checks if the student passed the exam
  isPassed() {
    return this.score >= 60;
  }
}