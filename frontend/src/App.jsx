import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { useTheme } from './hooks/useTheme';

import Home from './pages/Home';
import About from './pages/About';
import HealthRisks from './pages/HealthRisks';
import Causes from './pages/Causes';
import MythFact from './pages/MythFact';
import Quiz from './pages/Quiz';
import SafeFitness from './pages/SafeFitness';
import Resources from './pages/Resources';
import Dashboard from './pages/Dashboard';
import Feedback from './pages/Feedback';
import ProjectInfo from './pages/ProjectInfo';
import Participate from './pages/Participate';
import ParticipateForm from './pages/ParticipateForm';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import UserDashboard from './pages/UserDashboard';
import Profile from './pages/Profile';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <div className="app-shell">
            <Navbar theme={theme} onToggleTheme={toggleTheme} />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/health-risks" element={<HealthRisks />} />
                <Route path="/causes" element={<Causes />} />
                <Route path="/myth-fact" element={<MythFact />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/safe-fitness" element={<SafeFitness />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/participate" element={<Participate />} />
                <Route path="/participate/survey" element={<ParticipateForm formId="survey" />} />
                <Route path="/participate/register" element={<ParticipateForm formId="register" />} />
                <Route path="/participate/feedback" element={<ParticipateForm formId="feedback" />} />
                <Route path="/project-info" element={<ProjectInfo />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route
                  path="/account"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <ScrollToTop />
          </div>
          <ToastContainer
            position="bottom-right"
            autoClose={3200}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme={theme}
          />
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
}
