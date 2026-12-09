import { FileText, Download } from "lucide-react";

export default function Invoices() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">Invoices</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          View and manage your customer invoices.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#edf0f4] bg-white">
        <div className="border-b p-5">
          <h3 className="font-semibold">Recent Invoices</h3>
        </div>

        {["INV-1001", "INV-1002", "INV-1003"].map((invoice, index) => (
          <div key={invoice} className="flex items-center justify-between border-b p-5 last:border-0">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <FileText size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">{invoice}</p>
                <p className="mt-1 text-xs text-[#98a2b3]">
                  {`0${index + 3} Dec 2026`}
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold">
              <Download size={14} /> Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}