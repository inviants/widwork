import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-[#172033]">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen md:ml-[255px]">
       <Topbar onMenu={() => setSidebarOpen(true)} />

        <main className="min-h-[calc(100vh-85px)] p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-[#edf0f4] bg-white px-6 py-4 text-center text-xs text-[#8a94a6]">
          © {new Date().getFullYear()} Widwork. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;