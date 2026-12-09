import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { earningsData } from "../data/mockData";

export default function EarningsChart() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-[#172033]">
            Earnings Overview
          </h3>
          <p className="mt-1 text-xs text-[#98a2b3]">
            Your monthly revenue performance
          </p>
        </div>

        <select className="rounded-md border border-[#edf0f4] bg-white px-3 py-2 text-xs outline-none">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={earningsData}>
            <defs>
              <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4" />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#98a2b3" }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#98a2b3" }}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />

            <Tooltip
              formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Earnings"]}
            />

            <Area
              type="monotone"
              dataKey="earnings"
              stroke="#2563eb"
              strokeWidth={2.5}
              fill="url(#earningsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}