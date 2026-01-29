// src/App.tsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { Suspense, lazy, } from 'react';
import { useAuth } from './context/AuthContext';
import './App.css';
import About from './pages/Companies/About';
import Packages from './pages/Companies/Packages';
import Community from './pages/Companies/Community';

// Lazy load components for better performance
const AuthLayout = lazy(() => import('./components/layout/AuthLayout'));
const DashboardLayout = lazy(
  () => import('./components/layout/DashBoardLayout'),
);

// Auth Pages
const Login = lazy(() => import('./pages/auth/Login'));
const SignUp = lazy(() => import('./pages/auth/SignUp'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));
const EmailVerification = lazy(() => import('./pages/auth/EmailVerification'));
const ReactiveAccount = lazy(() => import('./pages/auth/ReactiveAccount'));

// Dashboard Pages
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'));
// Add other dashboard pages as needed

// Public Pages
const Home = lazy(() => import('./pages/Home/HomePage'));
// const Jobs = lazy(() => import('./pages/Jobs/Jobs'));
// const Companies = lazy(() => import('./pages/Companies/About'));
// const Career = lazy(() => import('./pages/Career/Career'));

// Shared Components
const NavBar = lazy(() => import('./components/shared/NavBar'));
const Footer = lazy(() => import('./components/shared/Footer'));

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sky-500"></div>
  </div>
);

// Protected Route component
const ProtectedRoute = ({
  children,
  requiredRole = null,
}: {
  children: React.ReactNode;
  requiredRole?: string | null;
}) => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Public Route component (redirects if authenticated)
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <>
                <NavBar />
                <Home />
                <Footer />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <NavBar />
                <About />
                <Footer />
              </>
            }
          />
          <Route
            path="/packages"
            element={
              <>
                <NavBar />
                <Packages />
                <Footer />
              </>
            }
          />
          <Route
            path="/community"
            element={
              <>
                <NavBar />
                <Community />
                <Footer />
              </>
            }
          />

          {/* Add other public routes when ready */}
          
          {/* <Route path="/jobs" element={<Jobs />} /> */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/career" element={<Career />} /> */}
         

          {/* Auth Routes with AuthLayout */}
          <Route
            element={
              <PublicRoute>
                <AuthLayout />
              </PublicRoute>
            }
          >
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route
              path="/verify-email/:token"
              element={<EmailVerification />}
            />
            <Route path="/reactivate-account" element={<ReactiveAccount />} />
          </Route>

          {/* Dashboard Routes with DashboardLayout */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            {/* Add other dashboard routes when ready */}
            {/* 
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="security" element={<Security />} />
            <Route path="find-job" element={<FindJob />} />
            <Route path="applications" element={<Applications />} />
            <Route path="whitelist-requests" element={<WhitelistRequests />} />
            */}
          </Route>

          {/* 404 Route */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                  404
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  Page not found
                </p>
                <a
                  href="/"
                  className="px-6 py-3 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                >
                  Go back home
                </a>
              </div>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
