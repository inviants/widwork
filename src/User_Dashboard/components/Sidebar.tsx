import {
  LayoutDashboard,
  Target,
  Briefcase,
  ListTodo,
  Wallet,
  Receipt,
  BarChart3,
  UserRound,
  Settings,
  Headphones,
  Bell,
  X,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        { name: "Dashboard", path: "/user-dashboard", icon: LayoutDashboard },
      ],
    },
    {
      title: "WORKSPACE",
      items: [
        { name: "My Leads", path: "/user-dashboard/leads", icon: Target },
        { name: "My Projects", path: "/user-dashboard/projects", icon: Briefcase },
        { name: "My Tasks", path: "/user-dashboard/tasks", icon: ListTodo },
      ],
    },
    {
      title: "FINANCE",
      items: [
        { name: "My Earnings", path: "/user-dashboard/earnings", icon: Wallet },
        { name: "Transactions", path: "/user-dashboard/transactions", icon: Receipt },
      ],
    },
    {
      title: "INSIGHTS",
      items: [
        { name: "Analytics", path: "/user-dashboard/analytics", icon: BarChart3 },
      ],
    },
    {
      title: "ACCOUNT",
      items: [
        { name: "My Profile", path: "/user-dashboard/profile", icon: UserRound },
        { name: "Notifications", path: "/user-dashboard/notifications", icon: Bell },
        { name: "Settings", path: "/user-dashboard/settings", icon: Settings },
        { name: "Support", path: "/user-dashboard/support", icon: Headphones },
      ],
    },
  ];

  return (
    <>
      {open && <div className="wd-sidebar-overlay" onClick={onClose} />}

      <aside className={`wd-sidebar ${open ? "wd-sidebar-open" : ""}`}>

        <div className="wd-brand">
          <div className="wd-brand-logo">W</div>
          <div>
            <h2>widwork</h2>
            <span>PARTNER PORTAL</span>
          </div>
          <button className="wd-mobile-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="wd-sidebar-content">
          {menuGroups.map((group) => (
            <div className="wd-menu-group" key={group.title}>
              <p className="wd-menu-title">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/user-dashboard"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `wd-menu-item ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={19} strokeWidth={1.8} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>

        <div className="wd-sidebar-bottom">
          <div className="wd-help-card">
            <div className="wd-help-icon">
              <Headphones size={20} />
            </div>
            <h4>Need assistance?</h4>
            <p>Our support team is here to help.</p>
            <button>Contact Support</button>
          </div>

          <button className="wd-logout">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>

      </aside>
    </>
  );
};

export default Sidebar;