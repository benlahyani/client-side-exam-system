// User model represents a system user.
// A user can be either a teacher or a student.

export class User {
  constructor(fullName, userId, password, role) {
    this.id = crypto.randomUUID();
    this.fullName = fullName;
    this.userId = userId;
    this.password = password;
    this.role = role;
    this.createdAt = new Date().toISOString();
  }

  isTeacher() {
    return this.role === "teacher";
  }

  isStudent() {
    return this.role === "student";
  }
}