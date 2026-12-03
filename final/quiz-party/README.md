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
| Vercel | Deployment |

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
git clone YOUR_REPOSITORY_URL
cd quiz-party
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

Live application: YOUR_VERCEL_URL

GitHub repository: YOUR_REPOSITORY_URL

## Limitations

The question catalog uses a local Fake API. Quiz scores are calculated on the client. Private cloud operations require internet access, and unfinished quiz sessions are not persisted after a page reload.

## Author

Individual React End-Term Project.
