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

  matchesSearch(searchText) {
    const search = searchText.toLowerCase();

    return (
      this.title.toLowerCase().includes(search) ||
      this.accessCode.toLowerCase().includes(search)
    );
  }
}