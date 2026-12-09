import { IndianRupee, TrendingUp, Wallet } from "lucide-react";
import EarningsChart from "../components/EarningsChart";

export default function Earnings() {
  const cards = [
    { title: "Total Earnings", value: "₹2,45,800", icon: IndianRupee },
    { title: "This Month", value: "₹48,000", icon: TrendingUp },
    { title: "Available Balance", value: "₹32,500", icon: Wallet },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">Earnings</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Track your business revenue and earnings.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-xl border border-[#edf0f4] bg-white p-5">
              <Icon className="mb-4 text-blue-600" size={22} />
              <p className="text-xs text-[#8a94a6]">{card.title}</p>
              <h2 className="mt-2 text-2xl font-bold">{card.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
        <EarningsChart />
      </div>
    </div>
  );
}