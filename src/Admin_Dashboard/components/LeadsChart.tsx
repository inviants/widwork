import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { leadsData } from "../data/mockData";

export default function LeadsChart() {
  return (
    <section className="rounded-[10px] border border-[#edf0f4] bg-white p-5">
      <h3 className="text-[13px] font-semibold text-[#344054]">
        Lead Performance
      </h3>

      <p className="mb-5 mt-1 text-[10px] text-[#98a2b3]">
        Leads received and converted
      </p>

      <div className="h-[245px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={leadsData}>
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

            <Bar
              dataKey="leads"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="converted"
              fill="#9dbbfa"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex gap-4 text-[10px] text-[#7f8998]">
        <span>■ Leads</span>
        <span>■ Converted</span>
      </div>
    </section>
  );
}