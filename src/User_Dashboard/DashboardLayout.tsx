import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

const DashboardLayout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="wd-layout">

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="wd-main">

        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="wd-content">
          <Outlet />
        </div>

        <footer className="wd-footer">
          © 2026 Widwork. All rights reserved.
        </footer>

      </main>

    </div>
  );
};

export default DashboardLayout;