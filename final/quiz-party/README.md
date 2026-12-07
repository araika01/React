# Quiz Party — Personal Quiz Builder & Trivia Platform

## Project Description

Quiz Party is a React web application that allows users to explore questions, create personal quizzes, complete quizzes, and track their performance.

The application contains 150 questions across six categories and supports personalized quiz management, authentication, analytics, and offline access.

## Main Features

- Question catalog with 150 questions
- Search, filtering, sorting, and pagination
- Question details with answers and explanations
- Email and Google authentication
- Personal quiz creation, editing, and deletion
- Interactive quiz gameplay
- Automatic score and accuracy calculation
- Persistent attempt history
- Dashboard with statistics and charts
- User profile
- Progressive Web App support
- Offline question catalog
- Responsive design

## Technologies

| Technology | Purpose |
|---|---|
| React | User interface |
| Vite | Development and build tool |
| React Router | Navigation and routing |
| Firebase Authentication | User authentication |
| Cloud Firestore | Persistent user data |
| Context API | Global authentication state |
| Recharts | Data visualization |
| Lucide React | Icons |
| Workbox | Service Worker and caching |
| GitHub Pages (gh-pages) | Deployment |

## API Resources

The application uses three related resources.

### Questions

A local Fake API provides 150 questions. It supports asynchronous requests, searching, filtering, sorting, pagination, and fetching questions by ID.

### Quizzes

Personal quizzes are stored in Cloud Firestore.

Supported operations:

- Create a quiz
- Read quizzes
- Update a quiz
- Delete a quiz

### Attempts

Quiz attempts are stored in Cloud Firestore after quiz completion. Each attempt contains selected answers, correct answers, score, accuracy, and completion date.

## Data Models

### Question (local Fake API, `src/data/questions.js`)

| Field | Type | Description |
|---|---|---|
| id | number | Unique ID (1–150) |
| question | string | Question text |
| category | string | Geography, History, Science, etc. |
| subcategory | string | Topic inside the category |
| difficulty | "Easy" \| "Medium" \| "Hard" | Difficulty level |
| type | "Multiple Choice" \| "True / False" | Question type |
| options | string[] | Answer options |
| correctAnswer | string | Correct option |
| explanation | string | Why the answer is correct |
| points | number | 10 / 20 / 30 depending on difficulty |

### Quiz (Firestore, `users/{uid}/quizzes/{quizId}`)

| Field | Type | Description |
|---|---|---|
| id | string | Firestore document ID |
| title | string | 3–80 characters |
| description | string | Up to 300 characters |
| questionIds | number[] | 1–50 unique Question IDs |
| userId | string | Owner's Firebase UID |
| createdAt | Timestamp | Server timestamp |
| updatedAt | Timestamp | Server timestamp, used for sorting |

### Attempt (Firestore, `users/{uid}/attempts/{attemptId}`)

| Field | Type | Description |
|---|---|---|
| id | string | Pre-generated document ID (prevents duplicate saves) |
| quizId | string | Related Quiz ID |
| quizTitle | string | Quiz title at the time of the attempt |
| answers | object[] | Per question: questionId, question, category, difficulty, selectedAnswer, correctAnswer, explanation, isCorrect, points, maxPoints |
| totalQuestions | number | Number of questions |
| correctCount | number | Correct answers |
| score | number | Points earned |
| maxScore | number | Maximum possible points |
| accuracy | number | Percentage of correct answers |
| userId | string | Owner's Firebase UID |
| createdAt | Timestamp | Server timestamp |

Relationships: a Quiz references Questions by `questionIds`, and an Attempt references a Quiz by `quizId` and stores the result for each Question.

## API Methods

| Method | Description |
|---|---|
| fetchQuestions(params) | Get filtered and paginated questions |
| fetchQuestionById(id) | Get question details |
| fetchQuestionsByIds(ids) | Get selected questions |
| fetchFilterOptions() | Get available filter options |
| fetchQuizzes(userId) | Get personal quizzes |
| fetchQuizById(userId, quizId) | Get quiz details |
| createQuiz(userId, values) | Create a quiz |
| updateQuiz(userId, quizId, values) | Update a quiz |
| deleteQuiz(userId, quizId) | Delete a quiz |
| createAttempt(userId, attemptId, result) | Save quiz results |
| fetchAttempts(userId) | Get attempt history |

## Application Routes

| Route | Page |
|---|---|
| / | Home |
| /about | About |
| /login | Login |
| /signup | Sign Up |
| /questions | Question Catalog |
| /questions/:id | Question Details |
| /my-quizzes | Personal Quizzes |
| /my-quizzes/new | Create Quiz |
| /my-quizzes/:id/edit | Edit Quiz |
| /my-quizzes/:id/play | Play Quiz |
| /dashboard | Dashboard |
| /profile | User Profile |
| /offline | Offline Page |
| * | Not Found |

Personal quizzes, gameplay, dashboard, and profile are protected routes.

## Project Structure

```text
src/
├── components/
├── context/
├── data/
├── hooks/
├── pages/
├── services/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## Authentication and Security

Firebase Authentication supports email/password and Google sign-in.

Firestore Security Rules restrict access to personal quizzes and attempts to their owners.

## Dashboard

The dashboard provides four main statistics:

- Total Quizzes
- Total Attempts
- Average Accuracy
- Total Questions

It also includes category accuracy and difficulty distribution charts, interactive filtering, and recent attempt history.

## PWA and Offline Support

Quiz Party supports installation in compatible browsers.

The Service Worker caches application assets. The cache service stores public question data for persistent access.

Users can browse questions and view question details offline. Authentication and cloud operations require an internet connection.

## Local Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/araika01/React.git
cd React/final/quiz-party
npm install
```

Create a `.env` file using `.env.example` and add your Firebase configuration.

Enable Email/Password and Google authentication in Firebase. Create a Firestore database and configure owner-based Security Rules.

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

Run code quality checks:

```bash
npm run lint
```

## Deployment

The application is deployed to GitHub Pages over HTTPS.

Live application: https://araika01.github.io/React/quiz-party/

GitHub repository: https://github.com/araika01/React/tree/main/final/quiz-party

To publish a new version:

```bash
npm run deploy
```

This builds the app and pushes `dist` to the `quiz-party` folder of the `gh-pages` branch. The app uses `HashRouter` because GitHub Pages has no server-side fallback for client-side routes. The GitHub Pages domain (`araika01.github.io`) must be listed in Firebase Authentication → Authorized domains for sign-in to work.

## Limitations

The question catalog uses a local Fake API. Quiz scores are calculated on the client. Private cloud operations require internet access, and unfinished quiz sessions are not persisted after a page reload.

## Author

Individual React End-Term Project.
