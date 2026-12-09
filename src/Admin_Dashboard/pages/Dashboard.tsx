import {
  Users,
  Handshake,
  Store,
  Target,
  IndianRupee,
  FolderKanban,
} from "lucide-react";

import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import LeadsChart from "../components/LeadsChart";
import RecentActivity from "../components/RecentActivity";

const Dashboard = () => {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-[#172033]">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Monitor your Widwork platform performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Users" value="12,840" change="+12.5%" icon={Users} />
        <StatCard title="Total Partners" value="1,245" change="+8.2%" icon={Handshake} />
        <StatCard title="Total Vendors" value="846" change="+6.4%" icon={Store} />
        <StatCard title="Total Leads" value="3,628" change="+14.8%" icon={Target} />
        <StatCard title="Total Revenue" value="₹8,45,620" change="+18.2%" icon={IndianRupee} />
        <StatCard title="Active Projects" value="524" change="+9.6%" icon={FolderKanban} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-[#edf0f4] bg-white p-5 xl:col-span-2">
          <RevenueChart />
        </div>

        <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
          <LeadsChart />
        </div>
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
        <RecentActivity />
      </div>
    </div>
  );
};

export default Dashboard;