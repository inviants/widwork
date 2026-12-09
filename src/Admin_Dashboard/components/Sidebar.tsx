import {
  LayoutDashboard,
  Users,
  Handshake,
  Store,
  Target,
  FolderKanban,
  ClipboardList,
  Receipt,
  Wallet,
  Percent,
  ShieldCheck,
  Headset,
  ChartNoAxesCombined,
  History,
  Settings,
  UserCircle,
  LogOut,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/admin-dashboard/overview", icon: LayoutDashboard },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Users", path: "/admin-dashboard/users", icon: Users },
      { name: "Partners", path: "/admin-dashboard/partners", icon: Handshake },
      { name: "Vendors", path: "/admin-dashboard/vendors", icon: Store },
      { name: "Leads", path: "/admin-dashboard/leads", icon: Target },
      { name: "Projects", path: "/admin-dashboard/projects", icon: FolderKanban },
      { name: "My Tasks", path: "/admin-dashboard/tasks", icon: ClipboardList },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { name: "Transactions", path: "/admin-dashboard/transactions", icon: Receipt },
      { name: "Payments", path: "/admin-dashboard/payments", icon: Wallet },
      { name: "Commissions", path: "/admin-dashboard/commissions", icon: Percent },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { name: "KYC Verification", path: "/admin-dashboard/kyc", icon: ShieldCheck },
      { name: "Support", path: "/admin-dashboard/support", icon: Headset },
      { name: "Analytics", path: "/admin-dashboard/analytics", icon: ChartNoAxesCombined },
      { name: "Activity Logs", path: "/admin-dashboard/activity-logs", icon: History },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { name: "Profile", path: "/admin-dashboard/profile", icon: UserCircle },
      { name: "Settings", path: "/admin-dashboard/settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-[100] flex h-screen w-[255px] flex-col border-r border-[#edf0f4] bg-white transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex h-[85px] items-center gap-3 border-b border-[#edf0f4] px-6">
          <div className="grid h-10 w-10 place-items-center rounded-[10px] bg-[#2563eb] text-xl font-extrabold text-white">
            W
          </div>

          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-1px] text-[#172033]">
              Widwork
            </h2>
            <span className="text-[9px] font-bold tracking-[1.6px] text-[#8a94a6]">
              ADMIN PANEL
            </span>
          </div>

          <button
            onClick={onClose}
            className="ml-auto text-[#667085] md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-[15px] py-[18px]">
          {menuGroups.map((group) => (
            <div key={group.title} className="mb-6">
              <p className="mb-2.5 px-3 text-[10px] font-bold tracking-[1.2px] text-[#a0a8b6]">
                {group.title}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `mb-1 flex h-[43px] items-center gap-3 rounded-[7px] px-3 text-[13px] transition ${
                        isActive
                          ? "bg-[#edf4ff] font-semibold text-[#2563eb]"
                          : "font-medium text-[#667085] hover:bg-[#f4f7fc] hover:text-[#2563eb]"
                      }`
                    }
                  >
                    <Icon size={17} strokeWidth={1.8} />
                    {item.name}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>

        <div className="border-t border-[#edf0f4] p-[15px]">
          <div className="mb-4 rounded-[9px] border border-[#e6edfc] bg-[#f5f8ff] p-[15px]">
            <Headset size={19} className="mb-2 text-[#2563eb]" />

            <h4 className="text-[13px] font-semibold text-[#344054]">
              Need assistance?
            </h4>

            <p className="my-2 text-[11px] leading-relaxed text-[#8490a4]">
              Contact the support team for help.
            </p>

            <button className="w-full rounded-md bg-[#2563eb] py-2 text-[11px] font-semibold text-white">
              Contact Support
            </button>
          </div>

          <button className="flex w-full items-center gap-2.5 px-2.5 py-2 text-[12px] text-[#667085] hover:text-red-500">
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}