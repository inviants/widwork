import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useAuth } from "../../login/auth.context";

interface TopbarProps {
  onMenuClick: () => void;
}

const Topbar = ({ onMenuClick }: TopbarProps) => {
  const location = useLocation();
  const { user } = useAuth();

  const pageTitles: Record<string, string> = {
    "/user-dashboard": "Dashboard",
    "/user-dashboard/leads": "My Leads",
    "/user-dashboard/projects": "My Projects",
    "/user-dashboard/earnings": "My Earnings",
    "/user-dashboard/analytics": "Analytics",
    "/user-dashboard/profile": "My Profile",
    "/user-dashboard/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "Workspace";

  const firstName = user?.firstName || "User";
  const lastName = user?.lastName || "";

  const fullName = `${firstName} ${lastName}`.trim();

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <header className="wd-topbar">

      <div className="wd-topbar-left">
        <button className="wd-menu-toggle" onClick={onMenuClick}>
          <Menu size={22} />
        </button>

        <div>
          <h2>{title}</h2>
          <p>Welcome to your workspace</p>
        </div>
      </div>

      <div className="wd-topbar-right">

        <div className="wd-search">
          <Search size={18} />
          <input placeholder="Search anything..." />
          <span>⌘ K</span>
        </div>

        <button className="wd-notification">
          <Bell size={20} />
          <span />
        </button>

        <div className="wd-user-menu">
          <div className="wd-avatar">
            {initials || "U"}
          </div>

          <div className="wd-user-info">
            <h4>{fullName}</h4>
            <p>{user?.role || "USER"}</p>
          </div>

          <ChevronDown size={16} />
        </div>

      </div>
    </header>
  );
};

export default Topbar;