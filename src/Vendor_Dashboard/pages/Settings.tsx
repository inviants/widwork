import { useState } from "react";
import { Save } from "lucide-react";

export default function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderNotifications, setOrderNotifications] = useState(true);
  const [marketingNotifications, setMarketingNotifications] = useState(false);

  const settings = [
    {
      title: "Email Notifications",
      detail: "Receive important updates through email.",
      value: emailNotifications,
      set: setEmailNotifications,
    },
    {
      title: "Order Notifications",
      detail: "Get notified when a new order arrives.",
      value: orderNotifications,
      set: setOrderNotifications,
    },
    {
      title: "Marketing Notifications",
      detail: "Receive promotional updates and announcements.",
      value: marketingNotifications,
      set: setMarketingNotifications,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Manage your vendor account preferences.
        </p>
      </div>

      <div className="max-w-3xl rounded-xl border border-[#edf0f4] bg-white p-6">
        <h3 className="mb-6 font-semibold">Notification Preferences</h3>

        <div className="space-y-6">
          {settings.map((setting) => (
            <div
              key={setting.title}
              className="flex items-center justify-between gap-4 border-b pb-5 last:border-0"
            >
              <div>
                <p className="text-sm font-semibold">{setting.title}</p>
                <p className="mt-1 text-xs text-[#8a94a6]">
                  {setting.detail}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={setting.value}
                onClick={() => setting.set(!setting.value)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  setting.value ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    setting.value ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => alert("Demo: Settings saved.")}
          className="mt-5 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white"
        >
          <Save size={15} /> Save Settings
        </button>
      </div>
    </div>
  );
}