import RevenueChart from "../components/RevenueChart";
import LeadsChart from "../components/LeadsChart";
import {
  ArrowUpRight,
  Users,
  IndianRupee,
  Target,
  FolderKanban,
} from "lucide-react";

const Analytics = () => {
  const metrics = [
    { label: "User Growth", value: "24.8%", icon: Users },
    { label: "Revenue Growth", value: "18.2%", icon: IndianRupee },
    { label: "Lead Conversion", value: "32.5%", icon: Target },
    { label: "Project Completion", value: "86.4%", icon: FolderKanban },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold">Platform Analytics</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Analyze platform growth and business performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-[#edf0f4] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#8a94a6]">{metric.label}</p>
                <Icon size={19} className="text-blue-600" />
              </div>

              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-2xl font-bold">{metric.value}</h3>
                <ArrowUpRight size={16} className="text-green-600" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-[#edf0f4] bg-white p-5 xl:col-span-2">
          <RevenueChart />
        </div>

        <div className="rounded-xl border border-[#edf0f4] bg-white p-5">
          <LeadsChart />
        </div>
      </div>
    </div>
  );
};

export default Analytics;