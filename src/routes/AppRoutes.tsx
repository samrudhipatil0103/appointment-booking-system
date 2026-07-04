/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

// Pages
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/ResetPasswordPage';
import { UserDashboard } from '../pages/UserDashboard';
import { BookAppointmentPage } from '../pages/BookAppointmentPage';
import { MyAppointments } from '../pages/MyAppointments';
import { ProfilePage } from '../pages/ProfilePage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { SettingsPage } from '../pages/SettingsPage';
import { AdminDashboard } from '../pages/AdminDashboard';
import { DoctorDashboard } from '../pages/DoctorDashboard';
import { NotFoundPage } from '../pages/NotFoundPage';

// Layout
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Spinner } from '../components/UIComponents';

// --- PROTECTED ROUTE FILTER WIDGET ---
interface ProtectedRouteProps {
  children: React.ReactElement;
  allowedRoles?: ('user' | 'doctor' | 'admin')[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50/50">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their default dashboard on mismatch
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'doctor') return <Navigate to="/doctor/dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* --- PUBLIC GUEST ROUTES --- */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* --- PATIENT PROTECTED DASHBOARD --- */}
          <Route 
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          {/* --- DOCTOR PROTECTED DASHBOARD --- */}
          <Route 
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/patients" element={<DoctorDashboard />} />
            <Route path="/doctor/availability" element={<DoctorDashboard />} />
          </Route>

          {/* --- ADMIN PROTECTED DASHBOARD --- */}
          <Route 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminDashboard />} />
            <Route path="/admin/doctors" element={<AdminDashboard />} />
            <Route path="/admin/appointments" element={<AdminDashboard />} />
            <Route path="/admin/services" element={<AdminDashboard />} />
            <Route path="/admin/reports" element={<AdminDashboard />} />
          </Route>

          {/* --- FALLBACK 404 ROUTE --- */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};
