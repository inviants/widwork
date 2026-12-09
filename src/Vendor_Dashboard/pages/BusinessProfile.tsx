import { useState } from "react";
import { Save } from "lucide-react";

export default function BusinessProfile() {
  const [form, setForm] = useState({
    businessName: "Widwork Vendor Services",
    ownerName: "Vendor Account",
    email: "vendor@example.com",
    phone: "+91 9876543210",
    address: "Kanpur, Uttar Pradesh",
    description: "Professional service provider.",
  });

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-[#e4e7ec] px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Business Profile</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Manage your business information.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Demo: Profile changes saved locally.");
        }}
        className="max-w-3xl space-y-5 rounded-xl border border-[#edf0f4] bg-white p-6"
      >
        {[
          ["businessName", "Business Name"],
          ["ownerName", "Owner Name"],
          ["email", "Email Address"],
          ["phone", "Contact Number"],
          ["address", "Business Address"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="text-xs font-semibold">{label}</label>
            <input
              value={form[key as keyof typeof form]}
              onChange={(e) => update(key, e.target.value)}
              className={inputClass}
            />
          </div>
        ))}

        <div>
          <label className="text-xs font-semibold">Business Description</label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className={inputClass}
          />
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
          <Save size={15} /> Save Profile
        </button>
      </form>
    </div>
  );
}