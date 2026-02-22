import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminAspirations from './pages/admin/Aspirations';
import AdminHistory from './pages/admin/History';
import AdminActivityLogs from './pages/admin/ActivityLogs';
import SiswaLayout from './layouts/SiswaLayout';
import SiswaSubmitAspiration from './pages/siswa/SubmitAspiration';
import SiswaMyAspirations from './pages/siswa/MyAspirations';

function RootRedirect() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-50">
        <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin' : '/siswa'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />

          {/* Root redirect */}
          <Route path="/" element={<RootRedirect />} />

          {/* Admin routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/aspirations" element={<AdminAspirations />} />
              <Route path="/admin/history" element={<AdminHistory />} />
              <Route path="/admin/activity-logs" element={<AdminActivityLogs />} />
            </Route>
          </Route>

          {/* Siswa routes */}
          <Route element={<ProtectedRoute allowedRoles={['siswa']} />}>
            <Route element={<SiswaLayout />}>
              <Route path="/siswa" element={<SiswaSubmitAspiration />} />
              <Route path="/siswa/aspirations" element={<SiswaMyAspirations />} />
            </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
