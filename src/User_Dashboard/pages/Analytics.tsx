import EarningsChart from "../components/EarningsChart";
import LeadsChart from "../components/LeadsChart";

const Analytics = () => {
  // Actual analytics data will come from backend
  const analytics = [
    {
      title: "Lead Conversion Rate",
      value: "0%",
    },
    {
      title: "Total Leads",
      value: "0",
    },
    {
      title: "Completed Projects",
      value: "0",
    },
    {
      title: "Average Earnings",
      value: "₹0",
    },
  ];

  return (
    <div className="wd-page">

      {/* Page Header */}
      <div className="wd-page-header">
        <div>
          <h1>Performance Analytics</h1>
          <p>Understand your business performance.</p>
        </div>

        <select className="wd-select">
          <option>Last 12 Months</option>
          <option>Last 6 Months</option>
          <option>This Month</option>
        </select>
      </div>

      {/* Statistics Cards */}
      <div className="wd-stats-grid">

        {analytics.map((item) => (
          <div className="wd-stat-card" key={item.title}>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        ))}

      </div>

      {/* Analytics Charts */}
      <div className="wd-charts-grid">
        <EarningsChart />
        <LeadsChart />
      </div>

    </div>
  );
};

export default Analytics;