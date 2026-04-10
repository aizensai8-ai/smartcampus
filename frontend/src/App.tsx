import { Navigate, Route, Routes } from "react-router-dom";

import { CampusLayout } from "@/components/campus/campus-layout";
import { AdminDashboardPage } from "@/pages/admin-dashboard-page";
import { AnnouncementsPage } from "@/pages/announcements-page";
import { CoursesPage } from "@/pages/courses-page";
import { FacilitiesPage } from "@/pages/facilities-page";
import { HomePage } from "@/pages/home-page";
import { LoginPage } from "@/pages/login-page";
import { SignupPage } from "@/pages/signup-page";
import { StudentPortalPage } from "@/pages/student-portal-page";
import { SupportPage } from "@/pages/support-page";

function App() {
  return (
    <Routes>
      <Route element={<CampusLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/portal" element={<StudentPortalPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />

        <Route path="/student-portal" element={<Navigate to="/portal" replace />} />
        <Route path="/events" element={<Navigate to="/announcements" replace />} />
        <Route path="/classes" element={<Navigate to="/courses" replace />} />
        <Route path="/campus-facilities" element={<Navigate to="/facilities" replace />} />
        <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="/admin/announcements" element={<Navigate to="/admin" replace />} />
        <Route path="/admin/courses" element={<Navigate to="/admin" replace />} />
        <Route path="/admin/facilities" element={<Navigate to="/admin" replace />} />
        <Route path="/admin/support" element={<Navigate to="/admin" replace />} />
        <Route path="/contact" element={<Navigate to="/support" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
