import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  ShoppingBag,
  Users,
  Wallet,
  ArrowDownToLine,
  Receipt,
  FileText,
  ChartNoAxesCombined,
  Star,
  Building2,
  ShieldCheck,
  Landmark,
  Bell,
  Headset,
  Settings,
  X,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", path: "overview", icon: LayoutDashboard },
    ],
  },
  {
    title: "BUSINESS",
    items: [
      { label: "My Services", path: "services", icon: BriefcaseBusiness },
      { label: "Add Service", path: "add-service", icon: PlusCircle },
    ],
  },
  {
    title: "ORDERS & CUSTOMERS",
    items: [
      { label: "Orders", path: "orders", icon: ShoppingBag },
      { label: "Customers", path: "customers", icon: Users },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { label: "Earnings", path: "earnings", icon: Wallet },
      { label: "Payouts", path: "payouts", icon: ArrowDownToLine },
      { label: "Transactions", path: "transactions", icon: Receipt },
      { label: "Invoices", path: "invoices", icon: FileText },
    ],
  },
  {
    title: "PERFORMANCE",
    items: [
      { label: "Analytics", path: "analytics", icon: ChartNoAxesCombined },
      { label: "Reviews", path: "reviews", icon: Star },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "Business Profile", path: "business-profile", icon: Building2 },
      { label: "KYC Verification", path: "kyc", icon: ShieldCheck },
      { label: "Bank Details", path: "bank-details", icon: Landmark },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      { label: "Notifications", path: "notifications", icon: Bell },
      { label: "Support", path: "support", icon: Headset },
      { label: "Settings", path: "settings", icon: Settings },
    ],
  },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[255px] flex-col border-r border-[#edf0f4] bg-white transition-transform duration-300 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[85px] items-center justify-between border-b border-[#edf0f4] px-6">
          <div>
            <h1 className="text-[23px] font-bold tracking-tight text-[#172033]">
              wid<span className="text-[#2563eb]">work</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[1.5px] text-[#98a2b3]">
              VENDOR PORTAL
            </p>
          </div>

          <button onClick={onClose} className="md:hidden">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          {menuGroups.map((group) => (
            <div key={group.title} className="mb-6">
              <p className="mb-2 px-3 text-[9px] font-bold tracking-[1px] text-[#98a2b3]">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={`/vendor-dashboard/${item.path}`}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12px] font-medium transition ${
                          isActive
                            ? "bg-[#edf4ff] text-[#2563eb]"
                            : "text-[#667085] hover:bg-[#f8fafc] hover:text-[#172033]"
                        }`
                      }
                    >
                      <Icon size={17} strokeWidth={1.8} />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#edf0f4] p-4">
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-[#f8fafc] p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#e8efff] text-xs font-bold text-[#2563eb]">
              VD
            </div>

            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#172033]">
                Vendor Account
              </p>
              <p className="text-[10px] text-[#98a2b3]">
                Business Partner
              </p>
            </div>
          </div>

          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}