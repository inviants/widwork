import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import { ordersChartData } from "../data/mockData";

const COLORS = ["#2563eb", "#16a36a", "#f59e0b", "#ef4444"];

export default function OrdersChart() {
  return (
    <div>
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-[#172033]">
          Order Statistics
        </h3>
        <p className="mt-1 text-xs text-[#98a2b3]">
          Overview of your orders
        </p>
      </div>

      <div className="relative h-[210px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ordersChartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={4}
            >
              {ordersChartData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 space-y-3">
        {ordersChartData.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-xs text-[#667085]">{item.name}</span>
            </div>

            <span className="text-xs font-semibold text-[#172033]">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}