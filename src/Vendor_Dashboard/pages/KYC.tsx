import { ShieldCheck, Upload } from "lucide-react";

export default function KYC() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">KYC Verification</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Complete verification to access vendor payouts.
        </p>
      </div>

      <div className="max-w-3xl rounded-xl border border-[#edf0f4] bg-white p-6">
        <div className="mb-6 flex items-center gap-3 rounded-lg bg-orange-50 p-4 text-orange-700">
          <ShieldCheck size={22} />
          <div>
            <p className="text-sm font-semibold">Verification Pending</p>
            <p className="mt-1 text-xs">
              Submit the required documents for verification.
            </p>
          </div>
        </div>

        {["PAN Card", "Aadhaar Card", "Business Registration"].map((item) => (
          <div key={item} className="mb-4 rounded-lg border border-[#edf0f4] p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold">{item}</h3>
                <p className="mt-1 text-xs text-[#98a2b3]">
                  Upload a clear document image or PDF.
                </p>
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold">
                <Upload size={14} /> Upload
                <input type="file" accept="image/*,.pdf" className="hidden" />
              </label>
            </div>
          </div>
        ))}

        <button className="mt-3 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
          Submit Documents
        </button>
      </div>
    </div>
  );
}