import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./AdminLayout";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Partners from "./pages/Partners";
import Vendors from "./pages/Vendors";
import Leads from "./pages/Leads";
import Projects from "./pages/Projects";
import MyTasks from "./pages/MyTasks";
import Transactions from "./pages/Transactions";
import Payments from "./pages/Payments";
import Commissions from "./pages/Commissions";
import KYC from "./pages/KYC";
import Support from "./pages/Support";
import Analytics from "./pages/Analytics";
import ActivityLogs from "./pages/ActivityLogs";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

const AdminDashboard = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="partners" element={<Partners />} />
        <Route path="vendors" element={<Vendors />} />
        <Route path="leads" element={<Leads />} />
        <Route path="projects" element={<Projects />} />
        <Route path="tasks" element={<MyTasks />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="payments" element={<Payments />} />
        <Route path="commissions" element={<Commissions />} />
        <Route path="kyc" element={<KYC />} />
        <Route path="support" element={<Support />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="activity-logs" element={<ActivityLogs />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="overview" replace />} />
      </Route>
    </Routes>
  );
};

export default AdminDashboard;