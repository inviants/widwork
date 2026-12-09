import { Bell, Lock, Shield, Globe, Database } from "lucide-react";

const settingGroups = [
  {
    title: "General Settings",
    description: "Configure basic platform preferences.",
    icon: Globe,
    items: [
      ["Platform Name", "Widwork"],
      ["Support Email", "support@widwork.com"],
      ["Default Currency", "INR"],
    ],
  },
  {
    title: "Security",
    description: "Manage account security and access controls.",
    icon: Shield,
    items: [
      ["Two-Factor Authentication", "Enabled"],
      ["Session Timeout", "30 minutes"],
      ["Login Alerts", "Enabled"],
    ],
  },
  {
    title: "Notifications",
    description: "Control administrative notifications.",
    icon: Bell,
    items: [
      ["New User Registration", "Enabled"],
      ["New Support Ticket", "Enabled"],
      ["Payment Notifications", "Enabled"],
    ],
  },
  {
    title: "Password & Access",
    description: "Manage your administrator account access.",
    icon: Lock,
    items: [
      ["Password", "Last updated recently"],
      ["Active Sessions", "Manage sessions"],
    ],
  },
  {
    title: "Database",
    description: "Database configuration and system information.",
    icon: Database,
    items: [
      ["Database", "PostgreSQL"],
      ["Environment", "Production"],
      ["Backup Status", "Configured"],
    ],
  },
];

const Settings = () => {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Manage platform configuration and preferences.
        </p>
      </div>

      <div className="space-y-5">
        {settingGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div
              key={group.title}
              className="rounded-xl border border-[#edf0f4] bg-white p-5"
            >
              <div className="flex items-start gap-3 border-b border-[#edf0f4] pb-4">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                  <Icon size={19} />
                </div>

                <div>
                  <h2 className="font-semibold">{group.title}</h2>
                  <p className="mt-1 text-xs text-[#8a94a6]">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#edf0f4]">
                {group.items.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-medium text-[#172033]">
                      {label}
                    </span>

                    <span className="text-sm text-[#8a94a6]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Settings;