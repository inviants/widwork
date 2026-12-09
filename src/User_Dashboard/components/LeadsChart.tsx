import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { leadsChartData } from "../data/mockData";

const LeadsChart = () => {

  return (
    <div className="wd-chart-card">

      <div className="wd-card-heading">
        <div>
          <h3>Lead Performance</h3>
          <p>Monthly lead generation</p>
        </div>

        <span className="wd-chart-label">Last 6 months</span>
      </div>

      <div className="wd-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={leadsChartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF0F5" />

            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />

            <Tooltip />

            <Bar
              dataKey="leads"
              fill="#2563EB"
              radius={[5, 5, 0, 0]}
              barSize={25}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default LeadsChart;