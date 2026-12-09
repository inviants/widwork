import {
  BriefcaseBusiness,
  ShoppingBag,
  CheckCircle,
  IndianRupee,
  Wallet,
  Star,
} from "lucide-react";

import StatCard from "../components/StatCard";
import EarningsChart from "../components/EarningsChart";
import OrdersChart from "../components/OrdersChart";
import RecentOrders from "../components/RecentOrders";
import RecentTransactions from "../components/RecentTransactions";

import { vendorStats } from "../data/mockData";

const icons = [
  BriefcaseBusiness,
  ShoppingBag,
  CheckCircle,
  IndianRupee,
  Wallet,
  Star,
];

export default function Dashboard() {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">
          Vendor Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Monitor your business performance and manage your services.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {vendorStats.map((stat, index) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={icons[index]}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-[#edf0f4] bg-white p-5 xl:col-span-2">
          <EarningsChart />
        </div>

        <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
          <OrdersChart />
        </div>
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
        <RecentOrders />
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
        <RecentTransactions />
      </div>
    </div>
  );
}