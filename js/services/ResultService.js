// ResultService manages exam results in localStorage.
// It is used by students to view grades and by teachers to view submissions.

import { ExamResult } from "../models/ExamResult.js";

export class ResultService {
  constructor() {
    this.storageKey = "examResults";
  }

  // Returns all saved exam results from localStorage
  getAllResults() {
    const data = localStorage.getItem(this.storageKey);

    if (!data) {
      return [];
    }

    const plainResults = JSON.parse(data);

    return plainResults.map(resultData => {
      const result = new ExamResult(
        resultData.studentId,
        resultData.studentName,
        resultData.examId,
        resultData.examTitle,
        resultData.score,
        resultData.correctAnswers,
        resultData.totalQuestions,
        resultData.selectedAnswers || []
      );

      result.id = resultData.id;
      result.submittedAt = resultData.submittedAt;

      return result;
    });
  }

  // Saves a new exam result
  saveResult(result) {
    const results = this.getAllResults();

    results.push(result);

    localStorage.setItem(this.storageKey, JSON.stringify(results));
  }

  // Returns all results of a specific student
  getResultsByStudentId(studentId) {
    const results = this.getAllResults();

    return results.filter(result => result.studentId === studentId);
  }

  // Returns all results of a specific exam
  getResultsByExamId(examId) {
    const results = this.getAllResults();

    return results.filter(result => result.examId === examId);
  }

  // Calculates the average score for a specific student
  getAverageScoreByStudentId(studentId) {
    const studentResults = this.getResultsByStudentId(studentId);

    if (studentResults.length === 0) {
      return 0;
    }

    const totalScore = studentResults.reduce((sum, result) => {
      return sum + result.score;
    }, 0);

    return Math.round(totalScore / studentResults.length);
  }
}