import EarningsChart from "../components/EarningsChart";
import LeadsChart from "../components/LeadsChart";

const Analytics = () => {

  return (
    <div className="wd-page">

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

      <div className="wd-stats-grid">
        <div className="wd-stat-card">
          <p>Lead Conversion Rate</p>
          <h2>46.6%</h2>
          <span className="wd-positive">+8.4%</span>
        </div>

        <div className="wd-stat-card">
          <p>Total Leads</p>
          <h2>124</h2>
          <span className="wd-positive">+12.5%</span>
        </div>

        <div className="wd-stat-card">
          <p>Completed Projects</p>
          <h2>18</h2>
          <span className="wd-positive">+6.2%</span>
        </div>

        <div className="wd-stat-card">
          <p>Average Earnings</p>
          <h2>₹7,500</h2>
          <span className="wd-positive">+10.5%</span>
        </div>
      </div>

      <div className="wd-charts-grid">
        <EarningsChart />
        <LeadsChart />
      </div>

    </div>
  );
};

export default Analytics;