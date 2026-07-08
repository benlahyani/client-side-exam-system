// Exam model represents one exam created by a teacher.
// It stores exam metadata, questions, creation date, and update date.

export class Exam {
  constructor(title, teacherId = null, description = "", category = "", accessCode = "", durationMinutes = 0) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.teacherId = teacherId;
    this.description = description;
    this.category = category;
    this.accessCode = accessCode;
    this.durationMinutes = durationMinutes;
    this.questions = [];
    this.createdAt = new Date().toISOString();
    this.updatedAt = this.createdAt;
  }

  addQuestion(question) {
    this.questions.push(question);
    this.markUpdated();
  }

  getQuestionCount() {
    return this.questions.length;
  }

  belongsToTeacher(teacherId) {
    return this.teacherId === teacherId;
  }

  matchesSearch(searchText) {
    const search = searchText.toLowerCase();

    return (
      this.title.toLowerCase().includes(search) ||
      this.accessCode.toLowerCase().includes(search)
    );
  }

  markUpdated() {
    this.updatedAt = new Date().toISOString();
  }

  wasUpdatedAfter(dateString) {
    return new Date(this.updatedAt) > new Date(dateString);
  }
}