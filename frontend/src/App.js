import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import api, { clearTokens } from './api';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentGrades from './pages/student/StudentGrades';
import StudentSchedule from './pages/student/StudentSchedule';
import StudentHomework from './pages/student/StudentHomework';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentNotes from './pages/student/StudentNotes';
import StudentAssessments from './pages/student/StudentAssessments';
import StudentTerms from './pages/student/StudentTerms';
import StudentExams from './pages/student/StudentExams';
import StudentParents from './pages/student/StudentParents';
import StudentCalendar from './pages/student/StudentCalendar';
import StudentSettings from './pages/student/StudentSettings';
import StudentArchive from './pages/student/StudentArchive';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherLessons from './pages/teacher/TeacherLessons';
import TeacherGrades from './pages/teacher/TeacherGrades';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherHomework from './pages/teacher/TeacherHomework';
import TeacherNotes from './pages/teacher/TeacherNotes';
import TeacherAssessments from './pages/teacher/TeacherAssessments';
import TeacherSchedule from './pages/teacher/TeacherSchedule';
import TeacherCalendar from './pages/teacher/TeacherCalendar';
import TeacherSettings from './pages/teacher/TeacherSettings';
import TeacherArchive from './pages/teacher/TeacherArchive';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminClassrooms from './pages/admin/AdminClassrooms';
import AdminAssignments from './pages/admin/AdminAssignments';
import AdminSettings from './pages/admin/AdminSettings';

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const { data } = await api.get('auth/profile/');
        setUser(data);
      } catch (error) {
        clearTokens();
        setUser(null);
        if (location.pathname !== '/prisijungti') {
          navigate('/prisijungti');
        }
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    clearTokens();
    setUser(null);
    navigate('/prisijungti');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Routes>
      <Route path="/prisijungti" element={<LoginPage onLogin={setUser} />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute user={user} roles={["ADMIN"]}>
            <Layout role={user?.role} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="pagrindinis" replace />} />
        <Route path="pagrindinis" element={<AdminDashboard />} />
        <Route path="vartotojai" element={<AdminUsers />} />
        <Route path="klases" element={<AdminClassrooms />} />
        <Route path="paskyrimai" element={<AdminAssignments />} />
        <Route path="nustatymai" element={<AdminSettings />} />
      </Route>

      <Route
        path="/mokytojas"
        element={
          <ProtectedRoute user={user} roles={["TEACHER"]}>
            <Layout role={user?.role} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="pagrindinis" replace />} />
        <Route path="pagrindinis" element={<TeacherDashboard />} />
        <Route path="pamokos" element={<TeacherLessons />} />
        <Route path="pazymiai" element={<TeacherGrades />} />
        <Route path="lankomumas" element={<TeacherAttendance />} />
        <Route path="namu-darbai" element={<TeacherHomework />} />
        <Route path="pastabos" element={<TeacherNotes />} />
        <Route path="atsiskaitymai" element={<TeacherAssessments />} />
        <Route path="tvarkarastis" element={<TeacherSchedule />} />
        <Route path="kalendorius" element={<TeacherCalendar />} />
        <Route path="nustatymai" element={<TeacherSettings />} />
        <Route path="archyvas" element={<TeacherArchive />} />
      </Route>

      <Route
        path="/mokinys"
        element={
          <ProtectedRoute user={user} roles={["STUDENT"]}>
            <Layout role={user?.role} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="pagrindinis" replace />} />
        <Route path="pagrindinis" element={<StudentDashboard />} />
        <Route path="pazymiai" element={<StudentGrades />} />
        <Route path="tvarkarastis" element={<StudentSchedule />} />
        <Route path="namu-darbai" element={<StudentHomework />} />
        <Route path="lankomumas" element={<StudentAttendance />} />
        <Route path="pastabos" element={<StudentNotes />} />
        <Route path="atsiskaitymai" element={<StudentAssessments />} />
        <Route path="trimestrai" element={<StudentTerms />} />
        <Route path="egzaminai" element={<StudentExams />} />
        <Route path="tevai" element={<StudentParents />} />
        <Route path="kalendorius" element={<StudentCalendar />} />
        <Route path="nustatymai" element={<StudentSettings />} />
        <Route path="archyvas" element={<StudentArchive />} />
      </Route>

      <Route path="*" element={<Navigate to="/prisijungti" replace />} />
    </Routes>
  );
};

export default App;
