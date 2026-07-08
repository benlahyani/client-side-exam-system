# Client Side Exam System

Final project for the Internet Programming Workshop.

This project is a client-side exam management system that runs in the browser only.
The system uses ES Modules, OOP classes, JSON, and localStorage.

## Student Details

Name: Ben Lahyani  
ID: 203130125  

GitHub Repository: https://github.com/benlahyani/client-side-exam-system

---

## Project Description

The system allows teachers to create and manage exams, and allows students to search for exams, take exams, submit answers, and view grades.

The project does not use a server or a database.  
All data is saved locally in the browser using localStorage.

---

## Main Technologies

- HTML
- CSS
- Bootstrap
- JavaScript
- ES Modules
- OOP Classes
- JSON
- localStorage

---

## User Roles

### Teacher

A teacher can:

- Register and login
- Create exams
- View exams created by the teacher
- Edit exam details
- Delete exams
- Add questions to exams
- Edit existing questions
- Delete questions
- View student results for each exam

### Student

A student can:

- Register and login
- Search available exams by title or access code
- View available exams
- Take exams
- Submit answers
- View immediate score
- View answer review after submission
- View completed exam history
- View average score
- See a warning if an exam was updated after a previous attempt

---

## Pages

### `index.html`

Home page.

Includes:

- Project title
- Student name and ID
- GitHub repository link
- Register link
- Login link
- Short description of the system

### `register.html`

Registration page.

Allows a new user to create an account and choose a role:

- Teacher
- Student

### `login.html`

Login page.

After successful login, the user is redirected according to role:

- Teacher -> `teacher-dashboard.html`
- Student -> `student-dashboard.html`

### `teacher-dashboard.html`

Teacher main page.

Includes:

- Teacher welcome message
- Create exam form
- List of exams created by the logged-in teacher
- Manage exam button
- Delete exam button
- Logout button

### `exam-details.html`

Exam management page for a single exam.

Includes:

- General exam information
- Edit exam information form
- Add question form
- Edit question option
- Delete question option
- Question list
- Student results for this exam

### `student-dashboard.html`

Student main page.

Includes:

- Student welcome message
- Completed exams count
- Average score
- Exam history
- Warning if an exam was updated after a previous submission
- Link to search exams
- Logout button

### `search-exams.html`

Exam search page for students.

Includes:

- Search by exam title or access code
- Show all exams button
- Exam status
- Last score if the student already completed the exam
- Warning if the exam changed after the last attempt
- Start Exam / Retake Exam button
- Disabled button for exams with no questions

### `take-exam.html`

Exam execution page.

Includes:

- Exam details
- Multiple choice questions
- Submit exam button
- Immediate score
- Passed / Failed status
- Answer review after submission
- Disabled form after submission

---

## Project Structure

```text
project-root/
│
├── index.html
├── register.html
├── login.html
├── teacher-dashboard.html
├── exam-details.html
├── student-dashboard.html
├── search-exams.html
├── take-exam.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    ├── app.js
    │
    ├── models/
    │   ├── User.js
    │   ├── Exam.js
    │   ├── Question.js
    │   └── ExamResult.js
    │
    ├── services/
    │   ├── AuthService.js
    │   ├── ExamService.js
    │   └── ResultService.js
    │
    ├── pages/
    │   ├── register.js
    │   ├── login.js
    │   ├── teacher-dashboard.js
    │   ├── exam-details.js
    │   ├── student-dashboard.js
    │   ├── search-exams.js
    │   └── take-exam.js
    │
    └── ui/
        └── ExamUI.js
```

Note: `app.js` and `ui/ExamUI.js` are original class project files.  
The final project flow is mainly handled through the page modules under `js/pages`.

---

## Main Classes

### `User`

Represents a system user.

Main fields:

- `id`
- `fullName`
- `userId`
- `password`
- `role`
- `createdAt`

Main methods:

- `isTeacher()`
- `isStudent()`

---

### `Exam`

Represents one exam created by a teacher.

Main fields:

- `id`
- `title`
- `teacherId`
- `description`
- `category`
- `accessCode`
- `durationMinutes`
- `questions`
- `createdAt`
- `updatedAt`

Main methods:

- `addQuestion(question)`
- `getQuestionCount()`
- `belongsToTeacher(teacherId)`
- `matchesSearch(searchText)`
- `markUpdated()`
- `wasUpdatedAfter(dateString)`

---

### `Question`

Represents one multiple-choice question.

Main fields:

- `id`
- `text`
- `answers`
- `correctAnswerIndex`

---

### `ExamResult`

Represents one submitted exam result.

Main fields:

- `id`
- `studentId`
- `studentName`
- `examId`
- `examTitle`
- `score`
- `correctAnswers`
- `totalQuestions`
- `selectedAnswers`
- `submittedAt`

Main methods:

- `isPassed()`

---

## Services

### `AuthService`

Responsible for user authentication.

Main responsibilities:

- Register users
- Login users
- Logout users
- Get the current logged-in user
- Save and load users from localStorage

localStorage keys:

- `users`
- `currentUser`

---

### `ExamService`

Responsible for exam management.

Main responsibilities:

- Save exams
- Update exams
- Delete exams
- Get all exams
- Get exam by ID
- Get exams by teacher ID

localStorage key:

- `exams`

---

### `ResultService`

Responsible for exam result management.

Main responsibilities:

- Save exam result
- Get all results
- Get results by student ID
- Get results by exam ID
- Calculate average score for a student

localStorage key:

- `examResults`

---

## OOP Diagram

```mermaid
classDiagram

class User {
  +String id
  +String fullName
  +String userId
  +String password
  +String role
  +String createdAt
  +isTeacher()
  +isStudent()
}

class Exam {
  +String id
  +String title
  +String teacherId
  +String description
  +String category
  +String accessCode
  +Number durationMinutes
  +Array questions
  +String createdAt
  +String updatedAt
  +addQuestion(question)
  +getQuestionCount()
  +belongsToTeacher(teacherId)
  +matchesSearch(searchText)
  +markUpdated()
  +wasUpdatedAfter(dateString)
}

class Question {
  +String id
  +String text
  +Array answers
  +Number correctAnswerIndex
}

class ExamResult {
  +String id
  +String studentId
  +String studentName
  +String examId
  +String examTitle
  +Number score
  +Number correctAnswers
  +Number totalQuestions
  +Array selectedAnswers
  +String submittedAt
  +isPassed()
}

class AuthService {
  +getAllUsers()
  +saveUsers(users)
  +register(fullName, userId, password, role)
  +login(userId, password)
  +getCurrentUser()
  +logout()
  +isLoggedIn()
}

class ExamService {
  +getAllExams()
  +saveExam(exam)
  +updateExam(updatedExam)
  +deleteExam(examId)
  +getExamById(examId)
  +getExamsByTeacherId(teacherId)
  +clearAllExams()
}

class ResultService {
  +getAllResults()
  +saveResult(result)
  +getResultsByStudentId(studentId)
  +getResultsByExamId(examId)
  +getAverageScoreByStudentId(studentId)
}

User "1" --> "many" Exam : teacher creates
User "1" --> "many" ExamResult : student submits
Exam "1" --> "many" Question : contains
Exam "1" --> "many" ExamResult : has results
AuthService --> User : manages
ExamService --> Exam : manages
ResultService --> ExamResult : manages
```

---

## Data Storage

The system uses localStorage.

Stored keys:

```text
users
currentUser
exams
examResults
```

Objects are saved as JSON using:

```javascript
JSON.stringify()
```

Objects are loaded back using:

```javascript
JSON.parse()
```

---

## How to Run

Open the project with VS Code.

Recommended way:

1. Install the Live Server extension.
2. Right click `index.html`.
3. Choose `Open with Live Server`.

---

## Important Notes

This project is for learning purposes.

Because the project is client-side only, passwords are saved in localStorage as plain text.  
In a real production system, authentication and password storage should be handled securely on a server.

---

## Implemented Bonus Features

- Search and filtering exams by title or access code
- Saving exam history
- Showing correct answers after exam submission
- Showing warnings when an exam was updated after a previous attempt
- Improved navigation between pages