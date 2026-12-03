import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route, } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Loading from "./components/Loading";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";

const Questions = lazy(
  () => import("./pages/Questions")
);

const QuestionDetails = lazy(
  () => import("./pages/QuestionDetails")
);

const MyQuizzes = lazy(
  () => import("./pages/MyQuizzes")
);

const QuizEditor = lazy(
  () => import("./pages/QuizEditor")
);

const PlayQuiz = lazy(
  () => import("./pages/PlayQuiz")
);

const Dashboard = lazy(
  () => import("./pages/Dashboard")
);

const Profile = lazy(
  () => import("./pages/Profile")
);

const Offline = lazy(
  () => import("./pages/Offline")
);

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />

            <Route path="about" element={<About />} />

            <Route path="login" element={<Login />} />

            <Route path="signup" element={<Signup />} />

            <Route path="questions">
              <Route index element={<Questions />} />

              <Route
                path=":id"
                element={<QuestionDetails />}
              />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="my-quizzes">
                <Route index element={<MyQuizzes />} />

                <Route
                  path="new"
                  element={<QuizEditor />}
                />

                <Route
                  path=":id/edit"
                  element={<QuizEditor />}
                />

                <Route
                  path=":id/play"
                  element={<PlayQuiz />}
                />
              </Route>

              <Route
                path="dashboard"
                element={<Dashboard />}
              />

              <Route
                path="profile"
                element={<Profile />}
              />
            </Route>

            <Route
              path="offline"
              element={<Offline />}
            />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}