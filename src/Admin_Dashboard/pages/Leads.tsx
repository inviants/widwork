import { useEffect, useState } from "react";

import {
  X,
  User,
  MapPin,
  Briefcase,
  FileText,
  MessageSquare,
  Loader2,
  RefreshCw,
  Save,
} from "lucide-react";

import ManagementTable from "../components/ManagementTable";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// ============================================
// TYPES
// ============================================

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

  user?: {
    id: string;
    firstName: string;
    lastName: string | null;
    email: string;
    phone: string | null;
  };

  attachments: Attachment[];
}

interface LeadResponse {
  success: boolean;
  message: string;
  data: {
    leads: Lead[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

interface DetailResponse {
  success: boolean;
  message: string;
  data: Lead;
}

interface TableLead {
  [key: string]: unknown;

  id: string;
  name: string;
  email: string;
  service: string;
  assignedTo: string;
  status: string;
  mobile: string;
  category: string;
  businessName: string;
  attachments: string;
  createdAt: string;
}

// ============================================
// REUSABLE DETAIL FIELD
// ============================================

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="break-words text-sm font-medium text-[#344054]">
        {value || "Not provided"}
      </p>
    </div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================

const Leads = () => {
  const [leads, setLeads] = useState<TableLead[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  const [updating, setUpdating] = useState(false);
  const [adminNote, setAdminNote] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [newStatus, setNewStatus] = useState("");

  const [updateMessage, setUpdateMessage] = useState("");

  // ============================================
  // FETCH ALL LEADS
  // ============================================

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/v1/admin/leads?page=1&limit=100`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const result: LeadResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to fetch leads.");
      }

      const formattedLeads = result.data.leads.map((lead) => ({
        id: lead.id,
        name: lead.customerName,
        email: lead.email || "Not provided",
        service: lead.service,
        assignedTo: "Not assigned",
        status: lead.status,
        mobile: lead.mobile,
        category: lead.category,
        businessName: lead.businessName || "N/A",
        attachments: `${lead.attachments?.length || 0} files`,
        createdAt: new Date(lead.createdAt).toLocaleDateString(),
      }));

      setLeads(formattedLeads);
    } catch (err) {
      console.error("Lead fetching error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH SINGLE LEAD DETAILS
  // ============================================

  const fetchLeadDetails = async (leadId: string) => {
    try {
      setDetailLoading(true);
      setDetailError("");
      setSelectedLead(null);
      setUpdateMessage("");

      const response = await fetch(
        `${API_URL}/api/v1/admin/leads/${leadId}`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const result: DetailResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to fetch lead details."
        );
      }

      setSelectedLead(result.data);

      setNewStatus(result.data.status);
      setAdminNote(result.data.adminNote || "");
      setRejectionReason(result.data.rejectionReason || "");
    } catch (err) {
      setDetailError(
        err instanceof Error
          ? err.message
          : "Unable to fetch lead details."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  // ============================================
  // UPDATE LEAD STATUS
  // ============================================

  const updateLead = async () => {
    if (!selectedLead) return;

    try {
      setUpdating(true);
      setUpdateMessage("");

      const response = await fetch(
        `${API_URL}/api/v1/admin/leads/${selectedLead.id}/status`,
        {
          method: "PATCH",

          credentials: "include",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            status: newStatus,
            adminNote,
            rejectionReason,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update lead."
        );
      }

      setSelectedLead(result.data);
      setNewStatus(result.data.status);

      setUpdateMessage("Lead updated successfully!");

      await fetchLeads();

    } catch (err) {
      setUpdateMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setUpdating(false);
    }
  };

  // ============================================
  // INITIAL FETCH
  // ============================================

  useEffect(() => {
    fetchLeads();
  }, []);

  // ============================================
  // LOADING
  // ============================================

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-2">
        <Loader2 className="animate-spin text-blue-600" size={20} />
        <p className="text-sm text-gray-500">
          Loading leads...
        </p>
      </div>
    );
  }

  // ============================================
  // ERROR
  // ============================================

  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-5">
        <p className="text-sm text-red-600">{error}</p>

        <button
          onClick={fetchLeads}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  // ============================================
  // MAIN UI
  // ============================================

  return (
    <div>

      {/* TOP BAR */}

      <div className="mb-4 flex items-center justify-between">

        <p className="text-sm text-gray-500">
          Total Leads: {leads.length}
        </p>

        <button
          onClick={fetchLeads}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          <RefreshCw size={14} />
          Refresh
        </button>

      </div>

      {/* LEADS TABLE */}

      <ManagementTable
        title="Leads Management"
        description="Track, assign and manage platform leads."
        data={leads}
        columns={[
          { key: "name", label: "Lead Name" },
          { key: "email", label: "Email" },
          { key: "service", label: "Service" },
          { key: "assignedTo", label: "Assigned To" },
          { key: "status", label: "Status" },
        ]}
        searchKey="name"
        onView={(record) => {
          fetchLeadDetails(String(record.id));
        }}
      />

      {/* =====================================
          LEAD DETAILS MODAL
      ===================================== */}

      {(detailLoading || selectedLead || detailError) && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">

          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">

              <div>
                <h2 className="text-lg font-semibold text-[#172033]">
                  Lead Details
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Complete customer information
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedLead(null);
                  setDetailError("");
                }}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* LOADING */}

            {detailLoading && (
              <div className="flex min-h-[250px] items-center justify-center gap-3">
                <Loader2 className="animate-spin text-blue-600" />
                <p className="text-sm text-gray-500">
                  Loading lead details...
                </p>
              </div>
            )}

            {/* ERROR */}

            {!detailLoading && detailError && (
              <div className="m-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
                {detailError}
              </div>
            )}

            {/* DETAILS */}

            {!detailLoading && selectedLead && (

              <div className="space-y-7 p-6">

                {/* CUSTOMER INFORMATION */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <User size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Customer Information
                    </h3>
                  </div>

                  <div className="grid gap-5 rounded-xl border border-gray-100 bg-gray-50/50 p-5 sm:grid-cols-2 lg:grid-cols-3">

                    <DetailField
                      label="Customer Name"
                      value={selectedLead.customerName}
                    />

                    <DetailField
                      label="Mobile"
                      value={selectedLead.mobile}
                    />

                    <DetailField
                      label="Alternate Mobile"
                      value={selectedLead.alternateMobile}
                    />

                    <DetailField
                      label="Email"
                      value={selectedLead.email}
                    />

                    <DetailField
                      label="WhatsApp"
                      value={selectedLead.whatsapp}
                    />

                  </div>

                </section>

                {/* BUSINESS INFORMATION */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <Briefcase size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Business & Service Information
                    </h3>
                  </div>

                  <div className="grid gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2 lg:grid-cols-3">

                    <DetailField
                      label="Business Name"
                      value={selectedLead.businessName}
                    />

                    <DetailField
                      label="Category"
                      value={selectedLead.category}
                    />

                    <DetailField
                      label="Service Required"
                      value={selectedLead.service}
                    />

                    <DetailField
                      label="Budget"
                      value={selectedLead.budget}
                    />

                    <DetailField
                      label="Interest"
                      value={selectedLead.interest}
                    />

                    <DetailField
                      label="Lead Source"
                      value={selectedLead.source}
                    />

                  </div>

                  <div className="mt-4 rounded-xl border border-gray-100 p-5">

                    <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-gray-400">
                      Service Description
                    </p>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                      {selectedLead.description || "No description provided."}
                    </p>

                  </div>

                </section>

                {/* LOCATION */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <MapPin size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Location Details
                    </h3>
                  </div>

                  <div className="grid gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2 lg:grid-cols-3">

                    <DetailField
                      label="State"
                      value={selectedLead.state}
                    />

                    <DetailField
                      label="City"
                      value={selectedLead.city}
                    />

                    <DetailField
                      label="Pincode"
                      value={selectedLead.pincode}
                    />

                    <div className="sm:col-span-2 lg:col-span-3">
                      <DetailField
                        label="Complete Address"
                        value={selectedLead.address}
                      />
                    </div>

                  </div>

                </section>

                {/* ADDITIONAL INFORMATION */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <MessageSquare size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Additional Information
                    </h3>
                  </div>

                  <div className="grid gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2">

                    <DetailField
                      label="Expected Closing Date"
                      value={
                        selectedLead.closingDate
                          ? new Date(selectedLead.closingDate).toLocaleDateString()
                          : null
                      }
                    />

                    <DetailField
                      label="Consent"
                      value={selectedLead.consent ? "Accepted" : "Not accepted"}
                    />

                    <div className="sm:col-span-2">
                      <DetailField
                        label="Additional Notes"
                        value={selectedLead.notes}
                      />
                    </div>

                  </div>

                </section>

                {/* ATTACHMENTS */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <FileText size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Uploaded Documents & Voice Notes
                    </h3>
                  </div>

                  {selectedLead.attachments?.length > 0 ? (

                    <div className="space-y-2">

                      {selectedLead.attachments.map((file) => (

                        <div
                          key={file.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-100 p-4"
                        >

                          <div className="flex items-center gap-3">

                            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                              <FileText size={18} />
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-gray-700">
                                {file.fileName}
                              </p>

                              <p className="mt-1 text-[10px] text-gray-400">
                                {file.fileCategory} · {file.mimeType}
                              </p>
                            </div>

                          </div>

                          <span className="text-[10px] text-gray-400">
                            {(file.fileSize / (1024 * 1024)).toFixed(2)} MB
                          </span>

                        </div>

                      ))}

                    </div>

                  ) : (

                    <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center">

                      <FileText className="mx-auto mb-2 text-gray-300" size={25} />

                      <p className="text-xs text-gray-400">
                        No attachments uploaded.
                      </p>

                    </div>

                  )}

                </section>

                {/* SUBMITTED BY */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <User size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Submitted By
                    </h3>
                  </div>

                  <div className="grid gap-5 rounded-xl border border-gray-100 p-5 sm:grid-cols-2">

                    <DetailField
                      label="User Name"
                      value={
                        selectedLead.user
                          ? `${selectedLead.user.firstName} ${selectedLead.user.lastName || ""}`.trim()
                          : null
                      }
                    />

                    <DetailField
                      label="User Email"
                      value={selectedLead.user?.email}
                    />

                    <DetailField
                      label="User Phone"
                      value={selectedLead.user?.phone}
                    />

                    <DetailField
                      label="Submitted On"
                      value={new Date(selectedLead.createdAt).toLocaleString()}
                    />

                  </div>

                </section>

                {/* ADMIN MANAGEMENT */}

                <section>

                  <div className="mb-4 flex items-center gap-2">
                    <Save size={17} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-[#172033]">
                      Admin Management
                    </h3>
                  </div>

                  <div className="space-y-4 rounded-xl border border-gray-100 bg-gray-50/50 p-5">

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-gray-600">
                        Lead Status
                      </label>

                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="ACCEPTED">Accepted</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="ASSIGNED">Assigned</option>
                        <option value="COMPLETED">Completed</option>
                      </select>
                    </div>

                    {newStatus === "REJECTED" && (
                      <div>
                        <label className="mb-2 block text-xs font-semibold text-gray-600">
                          Rejection Reason
                        </label>

                        <textarea
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Enter rejection reason..."
                          rows={3}
                          className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-blue-500"
                        />
                      </div>
                    )}

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-gray-600">
                        Admin Notes
                      </label>

                      <textarea
                        value={adminNote}
                        onChange={(e) => setAdminNote(e.target.value)}
                        placeholder="Write internal admin notes..."
                        rows={3}
                        className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none focus:border-blue-500"
                      />
                    </div>

                    {updateMessage && (
                      <p className="text-xs font-medium text-blue-600">
                        {updateMessage}
                      </p>
                    )}

                    <button
                      onClick={updateLead}
                      disabled={updating}
                      className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                      {updating ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Save size={15} />
                      )}

                      {updating ? "Updating..." : "Save Changes"}
                    </button>

                  </div>

                </section>

              </div>

            )}

            {/* MODAL FOOTER */}

            {selectedLead && (
              <div className="sticky bottom-0 border-t border-gray-100 bg-white px-6 py-4 text-right">

                <button
                  onClick={() => setSelectedLead(null)}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Close
                </button>

              </div>
            )}

          </div>

        </div>

      )}

    </div>
  );
};

export default Leads;