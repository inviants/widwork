import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Projects from "./pages/Projects";
import Earnings from "./pages/Earnings";
import Analytics from "./pages/Analytics";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import "./dashboard.css";
import MyTasks from "./pages/MyTasks";
import Notifications from "./pages/Notifications";

const UserDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>

        {/* Default Dashboard Route */}
        <Route
          index
          element={<Navigate to="/user-dashboard/overview" replace />}
        />

        {/* Dashboard Pages */}
        <Route path="overview" element={<Dashboard />} />
        <Route path="leads" element={<Leads />} />
        <Route path="projects" element={<Projects />} />
        <Route path="earnings" element={<Earnings />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="tasks" element={<MyTasks />} />
        <Route path="notifications" element={<Notifications />} />
       

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/user-dashboard/overview" replace />}
        />

      </Route>
    </Routes>
  );
};

export default UserDashboard;