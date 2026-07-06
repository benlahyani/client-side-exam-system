export class Exam {
  constructor(title, teacherId = null) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.teacherId = teacherId;
    this.questions = [];
    this.createdAt = new Date().toISOString();
  }

  addQuestion(question) {
    this.questions.push(question);
  }

  getQuestionCount() {
    return this.questions.length;
  }

  belongsToTeacher(teacherId) {
    return this.teacherId === teacherId;
  }
}