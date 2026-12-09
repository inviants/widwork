import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Users,
  CheckCircle,
  Clock,
  IndianRupee,
} from "lucide-react";

import StatCard from "../components/StatCard";
import EarningsChart from "../components/EarningsChart";
import LeadsChart from "../components/LeadsChart";
import RecentLeads from "../components/RecentLeads";

import { stats } from "../data/mockData";
import { useAuth } from "../../login/auth.context";

const Dashboard = () => {
  const { user } = useAuth();

  const firstName = user?.firstName || "User";
  const lastName = user?.lastName || "";

  return (
    <div className="wd-page">

      <div className="wd-welcome">
        <div>
          <span className="wd-welcome-label">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric",
            }).toUpperCase()}
          </span>

          <h1>
            Good afternoon, {firstName} {lastName} 👋
          </h1>

          <p>
            Here's what's happening with your Widwork account today.
          </p>
        </div>

        <Link to="/post-lead">
          <button className="wd-primary-btn">
            <ArrowUpRight size={18} />
            Post Lead
          </button>
        </Link>
      </div>

      <div className="wd-stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>

      <div className="wd-secondary-stats">

        <div>
          <div className="wd-mini-icon blue">
            <Users size={19} />
          </div>
          <div>
            <p>Total Converted Leads</p>
            <h3>21</h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon green">
            <CheckCircle size={19} />
          </div>
          <div>
            <p>Completed Projects</p>
            <h3>18</h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon orange">
            <Clock size={19} />
          </div>
          <div>
            <p>Pending Follow-ups</p>
            <h3>06</h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon purple">
            <IndianRupee size={19} />
          </div>
          <div>
            <p>Commission Pending</p>
            <h3>₹13,000</h3>
          </div>
        </div>

      </div>

      <div className="wd-charts-grid">
        <EarningsChart />
        <LeadsChart />
      </div>

      <RecentLeads />

    </div>
  );
};

export default Dashboard;