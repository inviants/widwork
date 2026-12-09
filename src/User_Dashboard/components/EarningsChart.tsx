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

const EarningsChart = () => {
  return (
    <div className="wd-chart-card">

      <div className="wd-card-heading">
        <div>
          <h3>Earnings Overview</h3>
          <p>Your monthly earning performance</p>
        </div>

        <select defaultValue="2026">
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
      </div>

      <div className="wd-chart-value">
        <h2>₹45,000</h2>
        <span>+18.4% this year</span>
      </div>

      <div className="wd-chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={earningsData}>
            <defs>
              <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF0F5" />

            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />

            <Tooltip formatter={(value) => [`₹${value}`, "Earnings"]} />

            <Area
              type="monotone"
              dataKey="earnings"
              stroke="#2563EB"
              strokeWidth={2.5}
              fill="url(#earningsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default EarningsChart;