import { useState } from "react";
import { Landmark, Save } from "lucide-react";

export default function BankDetails() {
  const [form, setForm] = useState({
    accountName: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
  });

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-[#e4e7ec] px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bank Details</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Manage the bank account used for vendor payouts.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Demo: Bank details submitted for verification.");
        }}
        className="max-w-2xl space-y-5 rounded-xl border border-[#edf0f4] bg-white p-6"
      >
        <Landmark size={28} className="text-blue-600" />

        {[
          ["accountName", "Account Holder Name"],
          ["accountNumber", "Account Number"],
          ["ifsc", "IFSC Code"],
          ["bankName", "Bank Name"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="text-xs font-semibold">{label}</label>
            <input
              required
              value={form[key as keyof typeof form]}
              onChange={(e) => update(key, e.target.value)}
              className={inputClass}
            />
          </div>
        ))}

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
          <Save size={15} /> Save Bank Details
        </button>
      </form>
    </div>
  );
}