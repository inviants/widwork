import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { revenueData } from "../data/mockData";

export default function RevenueChart() {
  return (
    <section className="rounded-[10px] border border-[#edf0f4] bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-semibold text-[#344054]">
            Revenue Overview
          </h3>

          <p className="mt-1 text-[10px] text-[#98a2b3]">
            Monthly revenue generated
          </p>
        </div>

        <select className="rounded-md border border-[#edf0f4] bg-white px-2 py-2 text-[10px] outline-none">
          <option>2026</option>
          <option>2025</option>
        </select>
      </div>

      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-[24px] font-semibold tracking-[-1px]">
          ₹18,60,000
        </h2>

        <span className="text-[10px] font-semibold text-[#16a36a]">
          +10.5%
        </span>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#eef1f5"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#7f8998" }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#7f8998" }}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={2.5}
              fill="url(#revenueFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}