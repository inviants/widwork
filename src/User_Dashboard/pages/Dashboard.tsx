import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Users,
  CheckCircle,
  Clock,
  Briefcase,
  // Target,
} from "lucide-react";

import StatCard from "../components/StatCard";
import EarningsChart from "../components/EarningsChart";
import LeadsChart from "../components/LeadsChart";
import RecentLeads from "../components/RecentLeads";

import { useAuth } from "../../login/auth.context";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

interface Lead {
  id: string;
  customerName: string;
  mobile: string;
  category: string;
  service: string;
  budget: string | null;
  status: string;
  createdAt: string;
}

interface LeadResponse {
  success: boolean;
  message: string;
  data: Lead[] | { leads: Lead[] };
}

const Dashboard = () => {
  const { user } = useAuth();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const firstName = user?.firstName || "User";
  const lastName = user?.lastName || "";

  // Fetch actual user leads
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/v1/leadpost/my-leads`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const result: LeadResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to fetch leads.");
      }

      const leadData = Array.isArray(result.data)
        ? result.data
        : result.data.leads;

      setLeads(leadData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Calculate actual statistics
  const totalLeads = leads.length;

  const pendingLeads = leads.filter(
    (lead) => lead.status === "PENDING"
  ).length;

  const inProgressLeads = leads.filter(
    (lead) =>
      ["UNDER_REVIEW", "ACCEPTED", "ASSIGNED"].includes(lead.status)
  ).length;

  const completedLeads = leads.filter(
    (lead) => lead.status === "COMPLETED"
  ).length;

  // Stat cards
  const stats = [
    {
      title: "Total Leads",
      value: totalLeads.toString(),
      icon: "Target",
      positive: false,
      change: "",
    },
    {
      title: "In Progress",
      value: inProgressLeads.toString(),
      icon: "Briefcase",
      positive: false,
      change: "",
    },
    {
      title: "Completed",
      value: completedLeads.toString(),
      icon: "Wallet",
      positive: false,
      change: "",
    },
    {
      title: "Pending",
      value: pendingLeads.toString(),
      icon: "Clock",
      positive: false,
      change: "",
    },
  ];

  return (
    <div className="wd-page">

      {/* Welcome Section */}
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

         <p className="
  max-w-xl rounded-lg
  border border-red-200
  bg-red-50
  px-3 py-2
  text-sm font-semibold
  leading-6 text-red-700
">
  Before generating leads, complete your profile.
  Add your personal and professional details to get started
  with Widwork.
</p>
        </div>

        <Link to="/post-lead">
          <button className="wd-primary-btn">
            <ArrowUpRight size={18} />
            Post Lead
          </button>
        </Link>
      </div>

      {/* API Error */}
      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-4">
          <p className="text-sm text-red-600">{error}</p>

          <button
            onClick={fetchLeads}
            className="text-sm font-semibold text-red-600 hover:underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Statistics */}
      <div className="wd-stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* Secondary Statistics */}
      <div className="wd-secondary-stats">

        <div>
          <div className="wd-mini-icon blue">
            <Users size={19} />
          </div>

          <div>
            <p>Total Converted Leads</p>
            <h3>
              {loading ? "..." : completedLeads + inProgressLeads}
            </h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon green">
            <CheckCircle size={19} />
          </div>

          <div>
            <p>Completed Leads</p>
            <h3>{loading ? "..." : completedLeads}</h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon orange">
            <Clock size={19} />
          </div>

          <div>
            <p>Pending Follow-ups</p>
            <h3>{loading ? "..." : pendingLeads}</h3>
          </div>
        </div>

        <div>
          <div className="wd-mini-icon purple">
            <Briefcase size={19} />
          </div>

          <div>
            <p>Total Active Leads</p>
            <h3>{loading ? "..." : inProgressLeads}</h3>
          </div>
        </div>

      </div>

      {/* Charts */}
      <div className="wd-charts-grid">
        <EarningsChart />
        <LeadsChart />
      </div>

      {/* Recent Leads */}
      <RecentLeads />

    </div>
  );
};

export default Dashboard;