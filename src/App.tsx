import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { Home } from './pages/Home';
import { Scholarships } from './pages/Scholarships';
import { ScholarshipDetails } from './pages/ScholarshipDetails';
import { EligibilityFinder } from './pages/EligibilityFinder';
import { MatchingResults } from './pages/MatchingResults';
import { About } from './pages/About';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminScholarships } from './pages/AdminScholarships';
import { AdminVerification } from './pages/AdminVerification';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public & Student Routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route
            path="/scholarships"
            element={
              <PublicLayout>
                <Scholarships />
              </PublicLayout>
            }
          />
          <Route
            path="/scholarships/:id"
            element={
              <PublicLayout>
                <ScholarshipDetails />
              </PublicLayout>
            }
          />
          <Route
            path="/find-scholarships"
            element={
              <PublicLayout>
                <EligibilityFinder />
              </PublicLayout>
            }
          />
          <Route
            path="/matches"
            element={
              <PublicLayout>
                <MatchingResults />
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <About />
              </PublicLayout>
            }
          />
          <Route
            path="/login"
            element={
              <PublicLayout>
                <Login />
              </PublicLayout>
            }
          />
          <Route
            path="/register"
            element={
              <PublicLayout>
                <Register />
              </PublicLayout>
            }
          />
          <Route
            path="/dashboard"
            element={
              <PublicLayout>
                <Dashboard />
              </PublicLayout>
            }
          />

          {/* Separate Admin Workspace Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/scholarships" element={<AdminScholarships />} />
          <Route path="/admin/verification" element={<AdminVerification />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
