import {  CheckCircle, ShoppingBag, Wallet } from "lucide-react";

const notifications = [
  {
    title: "New Order Received",
    detail: "You have received a new order from Rahul Sharma.",
    time: "10 minutes ago",
    icon: ShoppingBag,
  },
  {
    title: "Payment Received",
    detail: "Your payment of ₹12,500 has been credited.",
    time: "2 hours ago",
    icon: Wallet,
  },
  {
    title: "Service Approved",
    detail: "Your service has been approved by the admin.",
    time: "Yesterday",
    icon: CheckCircle,
  },
];

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Notifications</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Stay updated with your business activity.
        </p>
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white">
        {notifications.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={index} className="flex gap-4 border-b p-5 last:border-0">
              <div className="h-fit rounded-full bg-blue-50 p-3 text-blue-600">
                <Icon size={19} />
              </div>

              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-[#667085]">{item.detail}</p>
                <p className="mt-2 text-[10px] text-[#98a2b3]">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}