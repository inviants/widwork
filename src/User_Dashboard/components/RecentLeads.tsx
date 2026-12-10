import { useEffect, useState } from "react";
import { ArrowUpRight, Loader2, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

interface Lead {
  id: string;
  customerName: string;
  category: string;
  budget: string | null;
  status: string;
  createdAt: string;
}

interface LeadResponse {
  success: boolean;
  message: string;
  data: Lead[] | { leads: Lead[] };
}

const RecentLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

      // Latest leads first
      const sortedLeads = [...leadData].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

      setLeads(sortedLeads.slice(0, 5));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      PENDING: "Pending",
      UNDER_REVIEW: "Under Review",
      ACCEPTED: "Accepted",
      REJECTED: "Rejected",
      ASSIGNED: "Assigned",
      COMPLETED: "Completed",
    };

    return labels[status] || status;
  };

  return (
    <div className="wd-table-card">

      {/* Header */}
      <div className="wd-card-heading">
        <div>
          <h3>Recent Leads</h3>
          <p>Latest leads assigned to you</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchLeads}
            disabled={loading}
            className="text-gray-400 transition hover:text-gray-700"
            title="Refresh leads"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <Link
            to="/user-dashboard/leads"
            className="wd-view-all"
          >
            View All <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="wd-table-wrapper">
        <table className="wd-table">

          <thead>
            <tr>
              <th>LEAD DETAILS</th>
              <th>CATEGORY</th>
              <th>DATE</th>
              <th>VALUE</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>

            {/* Loading */}
            {loading && (
              <tr>
                <td colSpan={5}>
                  <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-400">
                    <Loader2 size={18} className="animate-spin" />
                    Loading recent leads...
                  </div>
                </td>
              </tr>
            )}

            {/* Error */}
            {!loading && error && (
              <tr>
                <td colSpan={5}>
                  <div className="py-8 text-center">
                    <p className="text-sm text-red-500">{error}</p>

                    <button
                      onClick={fetchLeads}
                      className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Try Again
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {/* Leads */}
            {!loading &&
              !error &&
              leads.map((lead) => (
                <tr key={lead.id}>

                  <td>
                    <div className="wd-lead-name">
                      <strong>{lead.customerName}</strong>
                      <span>{lead.id.slice(0, 8).toUpperCase()}</span>
                    </div>
                  </td>

                  <td>{lead.category}</td>

                  <td>
                    {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  <td>
                    {lead.budget || "Not specified"}
                  </td>

                  <td>
                    <span
                      className={`wd-status ${lead.status
                        .toLowerCase()
                        .replace("_", "-")}`}
                    >
                      {getStatusLabel(lead.status)}
                    </span>
                  </td>

                </tr>
              ))}

            {/* Empty State */}
            {!loading && !error && leads.length === 0 && (
              <tr>
                <td colSpan={5}>
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-gray-500">
                      No recent leads found.
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Your latest leads will appear here.
                    </p>
                  </div>
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

    </div>
  );
};

export default RecentLeads;