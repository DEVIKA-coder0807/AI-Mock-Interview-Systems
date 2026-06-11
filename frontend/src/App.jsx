import { AnimatePresence, motion } from 'framer-motion';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import HomePage from './pages/Home/HomePage.jsx';
import LoginPage from './pages/Login/LoginPage.jsx';
import RegisterPage from './pages/Register/RegisterPage.jsx';
import VerifyEmailPage from './pages/VerifyEmail/VerifyEmailPage.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';
import InterviewPage from './pages/Interview/InterviewPage.jsx';
import ResumeAnalyzerPage from './pages/ResumeAnalyzer/ResumeAnalyzerPage.jsx';
import ResultsPage from './pages/Results/ResultsPage.jsx';
import ProfilePage from './pages/Profile/ProfilePage.jsx';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import ProtectedLayout from './components/layout/ProtectedLayout.jsx';

function App() {
  const token = useAuthStore((state) => state.token);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="min-h-screen bg-slate-950 text-slate-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route element={<ProtectedLayout isAuthenticated={Boolean(token)} />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/interview" element={<InterviewPage />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
