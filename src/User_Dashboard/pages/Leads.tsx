import { useEffect, useState } from "react";

import {
  Search,
  Filter,
  Download,
  RefreshCw,
  Loader2,
  Eye,
  X,
  User,
  MapPin,
  Briefcase,
  FileText,
  MessageSquare,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// ==========================================
// TYPES
// ==========================================

interface Attachment {
  id: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  fileCategory: string;
}

interface Lead {
  id: string;
  customerName: string;
  mobile: string;
  alternateMobile: string | null;
  email: string | null;
  whatsapp: string | null;

  businessName: string | null;
  category: string;
  service: string;
  budget: string | null;
  description: string | null;

  state: string;
  city: string;
  address: string | null;
  pincode: string | null;

  source: string;
  interest: string;
  closingDate: string | null;
  notes: string | null;
  consent: boolean;

  status: string;
  adminNote: string | null;
  rejectionReason: string | null;

  createdAt: string;
  updatedAt: string;

  attachments: Attachment[];
}

interface LeadResponse {
  success: boolean;
  message: string;
  data: Lead[] | { leads: Lead[] };
}

// ==========================================
// DETAIL FIELD
// ==========================================

const DetailField = ({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) => (
  <div>
    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-gray-400">
      {label}
    </p>
    <p className="break-words text-sm font-medium text-gray-700">
      {value || "Not provided"}
    </p>
  </div>
);

// ==========================================
// STATUS LABEL
// ==========================================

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

// ==========================================
// MAIN COMPONENT
// ==========================================

const Leads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // ========================================
  // FETCH USER LEADS
  // ========================================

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

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredLeads = leads.filter((lead) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      lead.customerName.toLowerCase().includes(searchText) ||
      lead.id.toLowerCase().includes(searchText) ||
      lead.category.toLowerCase().includes(searchText) ||
      lead.service.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" || lead.status === filter;

    return matchesSearch && matchesFilter;
  });

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="wd-page flex min-h-[300px] items-center justify-center gap-3">
        <Loader2 className="animate-spin text-blue-600" size={22} />
        <p className="text-sm text-gray-500">Loading your leads...</p>
      </div>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <div className="wd-page">
        <div className="rounded-xl border border-red-100 bg-red-50 p-5">
          <p className="text-sm text-red-600">{error}</p>

          <button
            onClick={fetchLeads}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="wd-page">

      {/* HEADER */}

      <div className="wd-page-header">
        <div>
          <h1>My Leads</h1>
          <p>Manage and track all your submitted leads.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchLeads}
            className="wd-secondary-btn"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button className="wd-secondary-btn">
            <Download size={17} />
            Export
          </button>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Total Leads", value: leads.length },
          {
            label: "Pending",
            value: leads.filter((l) => l.status === "PENDING").length,
          },
          {
            label: "In Progress",
            value: leads.filter((l) =>
              ["UNDER_REVIEW", "ACCEPTED", "ASSIGNED"].includes(l.status)
            ).length,
          },
          {
            label: "Completed",
            value: leads.filter((l) => l.status === "COMPLETED").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-100 bg-white p-4"
          >
            <p className="text-xs text-gray-500">{item.label}</p>
            <h3 className="mt-2 text-2xl font-semibold text-gray-800">
              {item.value}
            </h3>
          </div>
        ))}
      </div>

      {/* FILTER BAR */}

      <div className="wd-filter-bar">
        <div className="wd-search">
          <Search size={18} />
          <input
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="ASSIGNED">Assigned</option>
          <option value="REJECTED">Rejected</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <button className="wd-secondary-btn">
          <Filter size={17} />
          Filters
        </button>
      </div>

      {/* TABLE */}

      <div className="wd-table-card">
        <div className="wd-table-wrapper">
          <table className="wd-table">
            <thead>
              <tr>
                <th>CLIENT</th>
                <th>LEAD ID</th>
                <th>CATEGORY</th>
                <th>DATE</th>
                <th>BUDGET</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <strong>{lead.customerName}</strong>
                    <div className="mt-1 text-xs text-gray-400">
                      {lead.mobile}
                    </div>
                  </td>

                  <td>{lead.id.slice(0, 8).toUpperCase()}</td>

                  <td>
                    <div>{lead.category}</div>
                    <div className="mt-1 text-xs text-gray-400">
                      {lead.service}
                    </div>
                  </td>

                  <td>
                    {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  <td>{lead.budget || "Not specified"}</td>

                  <td>
                    <span
                      className={`wd-status ${lead.status.toLowerCase().replace("_", "-")}`}
                    >
                      {getStatusLabel(lead.status)}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      <Eye size={14} />
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan={7} className="wd-empty">
                    {leads.length === 0
                      ? "You haven't submitted any leads yet."
                      : "No leads found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =====================================
          LEAD DETAILS MODAL
      ===================================== */}

      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Lead Details
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Your submitted lead information
                </p>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-7 p-6">

              {/* STATUS */}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 p-4">
                <div>
                  <p className="text-xs text-blue-500">Current Status</p>
                  <p className="mt-1 font-semibold text-blue-700">
                    {getStatusLabel(selectedLead.status)}
                  </p>
                </div>

                <p className="text-xs text-blue-500">
                  Lead ID: {selectedLead.id}
                </p>
              </div>

              {/* CUSTOMER */}

              <section>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <User size={17} className="text-blue-600" />
                  Customer Information
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  <DetailField label="Customer Name" value={selectedLead.customerName} />
                  <DetailField label="Mobile" value={selectedLead.mobile} />
                  <DetailField label="Alternate Mobile" value={selectedLead.alternateMobile} />
                  <DetailField label="Email" value={selectedLead.email} />
                  <DetailField label="WhatsApp" value={selectedLead.whatsapp} />
                </div>
              </section>

              {/* SERVICE */}

              <section>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Briefcase size={17} className="text-blue-600" />
                  Business & Service Details
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  <DetailField label="Business Name" value={selectedLead.businessName} />
                  <DetailField label="Category" value={selectedLead.category} />
                  <DetailField label="Service" value={selectedLead.service} />
                  <DetailField label="Budget" value={selectedLead.budget} />
                  <DetailField label="Interest" value={selectedLead.interest} />
                  <DetailField label="Source" value={selectedLead.source} />
                </div>

                <div className="mt-4 rounded-xl border border-gray-100 p-5">
                  <DetailField
                    label="Description"
                    value={selectedLead.description}
                  />
                </div>
              </section>

              {/* LOCATION */}

              <section>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <MapPin size={17} className="text-blue-600" />
                  Location Details
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  <DetailField label="State" value={selectedLead.state} />
                  <DetailField label="City" value={selectedLead.city} />
                  <DetailField label="Pincode" value={selectedLead.pincode} />
                  <DetailField label="Address" value={selectedLead.address} />
                </div>
              </section>

              {/* ADDITIONAL INFORMATION */}

              <section>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <MessageSquare size={17} className="text-blue-600" />
                  Additional Information
                </h3>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2">
                  <DetailField
                    label="Closing Date"
                    value={
                      selectedLead.closingDate
                        ? new Date(selectedLead.closingDate).toLocaleDateString("en-IN")
                        : null
                    }
                  />

                  <DetailField
                    label="Consent"
                    value={selectedLead.consent ? "Accepted" : "Not accepted"}
                  />

                  <DetailField
                    label="Notes"
                    value={selectedLead.notes}
                  />
                </div>
              </section>

              {/* ATTACHMENTS */}

              <section>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <FileText size={17} className="text-blue-600" />
                  Uploaded Documents & Voice Notes
                </h3>

                {selectedLead.attachments?.length > 0 ? (
                  <div className="space-y-2">
                    {selectedLead.attachments.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between rounded-xl border border-gray-100 p-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            {file.fileName}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {file.fileCategory} · {file.mimeType}
                          </p>
                        </div>

                        <span className="text-xs text-gray-400">
                          {(file.fileSize / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-gray-200 p-6 text-center text-sm text-gray-400">
                    No attachments uploaded.
                  </div>
                )}
              </section>

              {/* ADMIN UPDATE */}

              <section>
                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Updates From Widwork
                </h3>

                <div className="rounded-xl border border-gray-100 p-5">
                  <DetailField
                    label="Admin Note"
                    value={selectedLead.adminNote}
                  />

                  {selectedLead.status === "REJECTED" && (
                    <div className="mt-4">
                      <DetailField
                        label="Rejection Reason"
                        value={selectedLead.rejectionReason}
                      />
                    </div>
                  )}
                </div>
              </section>

              {/* SUBMISSION DATE */}

              <section>
                <div className="rounded-xl bg-gray-50 p-4">
                  <DetailField
                    label="Submitted On"
                    value={new Date(selectedLead.createdAt).toLocaleString("en-IN")}
                  />
                </div>
              </section>

            </div>

            {/* FOOTER */}

            <div className="sticky bottom-0 border-t border-gray-100 bg-white px-6 py-4 text-right">
              <button
                onClick={() => setSelectedLead(null)}
                className="rounded-lg bg-gray-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-gray-700"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Leads;