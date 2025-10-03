import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { useAuth, AuthProvider } from "./contexts/AuthContext";
import LoginForm from "./components/Auth/LoginForm";
import Layout from "./components/Layout/Layout";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import FacultyDashboard from "./components/Dashboard/FacultyDashboard";
import StudentDashboard from "./components/Dashboard/StudentDashboard";
import AttendancePage from "./components/Pages/AttendancePage";
import TimetablePage from "./components/Pages/TimetablePage";
import ProfilePage from "./components/Pages/ProfilePage";
import ExamsPage from "./components/Pages/ExamsPage";
import FeesPage from "./components/Pages/FeesPage";
import LeaveManagementPage from "./components/Pages/LeaveManagementPage";
import UserManagementPage from "./components/Pages/UserManagementPage";
import CoursesPage from "./components/Pages/CoursesPage";

// Optional pages (import if they exist)
// import LibraryPage from "./components/Pages/LibraryPage";
// import LeavePage from "./components/Pages/LeavePage";
// import NotificationsPage from "./components/Pages/NotificationsPage";
// import ReportsPage from "./components/Pages/ReportsPage";
// import UsersPage from "./components/Pages/UsersPage";
// import CoursesPage from "./components/Pages/CoursesPage";
// import AssetsPage from "./components/Pages/AssetsPage";
// import SettingsPage from "./components/Pages/SettingsPage";

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) return <LoginForm />;

  const renderDashboard = () => {
    switch (user.role) {
      case "admin":
        return <AdminDashboard />;
      case "faculty":
        return <FacultyDashboard />;
      case "student":
        return <StudentDashboard />;
      default:
        return <div>Unknown role</div>;
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return renderDashboard();
      case "profile":
        return <ProfilePage />;
      case "attendance":
        return <AttendancePage />;
      case "timetable":
        return <TimetablePage />;
      case "exams":
        return <ExamsPage />;
      case "fees":
        return <FeesPage />;
      case "leave":
        return <LeaveManagementPage />;
      case "users":
        return <UserManagementPage />;
      case "courses":
        return <CoursesPage />;
      // Only render pages that are imported
      default:
        return renderDashboard();
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
