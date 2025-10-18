import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import TeacherDashboardPage from './pages/TeacherDashboardPage';
import CourseDetailPage from './pages/CourseDetailPage';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import { UserRole } from './types';

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />

              <Route path="/dashboard/student" element={
                // Fix: Used UserRole.STUDENT enum member instead of the string "student" to satisfy the component's prop type.
                <ProtectedRoute role={UserRole.STUDENT}>
                  <StudentDashboardPage />
                </ProtectedRoute>
              } />

              <Route path="/dashboard/teacher" element={
                // Fix: Used UserRole.TEACHER enum member instead of the string "teacher" to satisfy the component's prop type.
                <ProtectedRoute role={UserRole.TEACHER}>
                  <TeacherDashboardPage />
                </ProtectedRoute>
              } />

              <Route path="/course/:id" element={
                <ProtectedRoute>
                  <CourseDetailPage />
                </ProtectedRoute>
              } />
              
            </Routes>
          </Layout>
        </HashRouter>
      </CourseProvider>
    </AuthProvider>
  );
}

export default App;
