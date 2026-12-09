import { useState } from "react";
import { Save } from "lucide-react";

export default function AddService() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
  });

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-[#e4e7ec] bg-white px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">Add New Service</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Add a new service to your vendor profile.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Demo: Service submitted for admin approval.");
        }}
        className="max-w-3xl space-y-6 rounded-xl border border-[#edf0f4] bg-white p-6"
      >
        <div>
          <label className="text-xs font-semibold text-[#344054]">
            Service Name
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Enter service name"
            className={inputClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#344054]">
              Category
            </label>
            <select
              required
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className={inputClass}
            >
              <option value="">Select Category</option>
              <option>Interior Design</option>
              <option>Construction</option>
              <option>Electrical</option>
              <option>Plumbing</option>
              <option>Painting</option>
              <option>Maintenance</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#344054]">
              Starting Price (₹)
            </label>
            <input
              required
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="Enter price"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#344054]">
            Description
          </label>
          <textarea
            required
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe your service..."
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <button className="flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-3 text-xs font-semibold text-white hover:bg-blue-700">
            <Save size={15} />
            Submit for Approval
          </button>
        </div>
      </form>
    </div>
  );
}