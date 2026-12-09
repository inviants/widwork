import { useState } from "react";
import { Headset, Send } from "lucide-react";

export default function Support() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Support Center</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Need help? Contact the Widwork support team.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 lg:col-span-2">
          <Headset size={28} className="mb-4 text-blue-600" />
          <h3 className="mb-5 font-semibold">Create Support Ticket</h3>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo: Support request submitted.");
            }}
            className="space-y-4"
          >
            <input
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full rounded-lg border p-3 text-sm outline-none"
            />

            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue..."
              className="w-full rounded-lg border p-3 text-sm outline-none"
            />

            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white">
              <Send size={15} /> Submit Ticket
            </button>
          </form>
        </div>

        <div className="rounded-xl border bg-white p-6">
          <h3 className="font-semibold">Support Information</h3>
          <p className="mt-4 text-xs text-[#8a94a6]">Email Support</p>
          <p className="mt-1 text-sm font-medium">support@widwork.com</p>

          <p className="mt-5 text-xs text-[#8a94a6]">Working Hours</p>
          <p className="mt-1 text-sm font-medium">Mon – Sat, 10 AM – 6 PM</p>
        </div>
      </div>
    </div>
  );
}