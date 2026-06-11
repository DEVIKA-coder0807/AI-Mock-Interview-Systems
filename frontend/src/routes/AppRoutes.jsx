import { Navigate } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage.jsx';
import LoginPage from '../pages/Login/LoginPage.jsx';
import RegisterPage from '../pages/Register/RegisterPage.jsx';
import VerifyEmailPage from '../pages/VerifyEmail/VerifyEmailPage.jsx';
import DashboardPage from '../pages/Dashboard/DashboardPage.jsx';
import InterviewPage from '../pages/Interview/InterviewPage.jsx';
import ResumeAnalyzerPage from '../pages/ResumeAnalyzer/ResumeAnalyzerPage.jsx';
import ResultsPage from '../pages/Results/ResultsPage.jsx';
import ProfilePage from '../pages/Profile/ProfilePage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';
import ProtectedLayout from '../components/layout/ProtectedLayout.jsx';

const AppRoutes = ({ isAuthenticated }) => [
  { path: '/', element: <HomePage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  {
    path: '/',
    element: <ProtectedLayout isAuthenticated={isAuthenticated} />,
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/interview', element: <InterviewPage /> },
      { path: '/resume-analyzer', element: <ResumeAnalyzerPage /> },
      { path: '/results', element: <ResultsPage /> },
      { path: '/profile', element: <ProfilePage /> }
    ]
  },
  { path: '/404', element: <NotFoundPage /> },
  { path: '*', element: <Navigate to="/404" replace /> }
];

export default AppRoutes;
