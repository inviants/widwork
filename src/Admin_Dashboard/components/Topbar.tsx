
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

interface TopbarProps {
  onMenu: () => void;
}

const titles: Record<string, string> = {
  overview: "Dashboard",
  users: "All Users",
  partners: "Partners",
  vendors: "Vendors",
  leads: "Leads",
  projects: "Projects",
  tasks: "My Tasks",
  transactions: "Transactions",
  payments: "Payments",
  commissions: "Commissions",
  kyc: "KYC Verification",
  support: "Support",
  analytics: "Analytics",
  "activity-logs": "Activity Logs",
  profile: "Admin Profile",
  settings: "Settings",
};

export default function Topbar({ onMenu }: TopbarProps) {
  const location = useLocation();

  const segments = location.pathname.split("/").filter(Boolean);
  const key = segments[segments.length - 1] || "overview";

  return (
    <header className="sticky top-0 z-30 flex h-[85px] min-h-[85px] items-center justify-between border-b border-[#edf0f4] bg-white px-4 sm:px-7">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Open navigation menu"
          className="rounded-md p-1 text-[#475467] transition hover:bg-gray-100 md:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-[17px] font-semibold text-[#172033]">
            {titles[key] || "Dashboard"}
          </h2>

          <p className="mt-1 text-[11px] text-[#98a2b3]">
            Welcome to Widwork administration
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden h-[39px] w-[230px] items-center gap-2 rounded-[7px] border border-[#edf0f4] px-3 text-[#98a2b3] lg:flex">
          <Search size={16} />

          <input
            placeholder="Search anything..."
            aria-label="Search"
            className="w-full min-w-0 bg-transparent text-[12px] outline-none"
          />

          <span className="whitespace-nowrap rounded bg-[#f3f5f8] px-1.5 py-1 text-[10px]">
            /
          </span>
        </div>

        <button
          aria-label="Notifications"
          className="relative rounded-md p-1 text-[#667085] transition hover:bg-gray-100"
        >
          <Bell size={19} />
          <span className="absolute right-0 top-0 h-[7px] w-[7px] rounded-full bg-red-500" />
        </button>

        <div className="flex cursor-pointer items-center gap-2.5">
          <div className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#e8efff] font-bold text-[#2563eb]">
            AD
          </div>

          <div className="hidden sm:block">
            <h4 className="text-[12px] font-semibold text-[#344054]">
              Admin
            </h4>

            <p className="mt-1 text-[10px] text-[#98a2b3]">
              Super Administrator
            </p>
          </div>

          <ChevronDown
            size={15}
            className="hidden text-[#98a2b3] sm:block"
          />
        </div>
      </div>
    </header>
  );
}
