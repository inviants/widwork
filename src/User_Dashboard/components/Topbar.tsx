import { useState } from "react";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  LogOut,
  UserRound,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../login/auth.context";

interface TopbarProps {
  onMenuClick: () => void;
}

const Topbar = ({ onMenuClick }: TopbarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const pageTitles: Record<string, string> = {
    "/user-dashboard": "Dashboard",
    "/user-dashboard/leads": "My Leads",
    "/user-dashboard/projects": "My Projects",
    "/user-dashboard/earnings": "My Earnings",
    "/user-dashboard/analytics": "Analytics",
    "/user-dashboard/profile": "My Profile",
    "/user-dashboard/settings": "Settings",
    "/user-dashboard/notifications": "Notifications",
  };

  const title = pageTitles[location.pathname] || "Workspace";

  const firstName = user?.firstName || "User";
  const lastName = user?.lastName || "";

  const fullName = `${firstName} ${lastName}`.trim();

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "https://widwork.com";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="wd-topbar">

      {/* Left Section */}
      <div className="wd-topbar-left">
        <button
          className="wd-menu-toggle"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        <div>
          <h2>{title}</h2>
          <p>Welcome to your workspace</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="wd-topbar-right">

        {/* Search */}
        <div className="wd-search">
          <Search size={18} />
          <input placeholder="Search anything..." />
          <span>⌘ K</span>
        </div>

        {/* Notifications */}
        <button
          className="wd-notification"
          onClick={() => navigate("/user-dashboard/notifications")}
        >
          <Bell size={20} />
          <span />
        </button>

        {/* User Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="wd-user-menu"
            aria-expanded={dropdownOpen}
          >
            <div className="wd-avatar">
              {initials}
            </div>

            <div className="wd-user-info">
              <h4>{fullName}</h4>
              <p>{user?.role || "USER"}</p>
            </div>

            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          <div
            className={`absolute right-0 top-full z-[1000] w-56 pt-3 transition-all duration-200 ${
              dropdownOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl">

              {/* User Details */}
              <div className="border-b border-gray-100 px-3 py-3">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {fullName}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {user?.role || "USER"}
                </p>
              </div>

              {/* Profile */}
              <button
                onClick={() => {
                  navigate("/user-dashboard/profile");
                  setDropdownOpen(false);
                }}
                className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                <UserRound size={17} />
                My Profile
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Topbar;