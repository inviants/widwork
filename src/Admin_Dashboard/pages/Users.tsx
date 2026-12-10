import { useCallback, useEffect, useState } from "react";

import {
  X,
  User,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

import ManagementTable from "../components/ManagementTable";

const API_URL = import.meta.env.VITE_API_URL;

/* ================================
   TYPES
================================ */

interface UserProfile {
  fullName?: string | null;
  phone?: string | null;
  city?: string | null;
  serviceCategory?: string | null;
  experience?: string | null;

  accountHolderName?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  ifscCode?: string | null;
  branchName?: string | null;
  accountType?: string | null;

  upiId?: string | null;
  preferredPayment?: string | null;

  verificationStatus?: string | null;
  isProfileComplete?: boolean;
  adminNote?: string | null;
  verifiedAt?: string | null;
}

interface ApiUser {
  id: string;
  name?: string | null;
  fullName?: string | null;
  email?: string | null;
  phone?: string | null;
  role?: string | null;
  status?: string | null;
  accountStatus?: string | null;
  createdAt?: string | null;

  profile?: UserProfile | null;
  userProfile?: UserProfile | null;
}

interface UsersResponse {
  success?: boolean;

  data?: {
    users?: ApiUser[];
  } | ApiUser[];

  users?: ApiUser[];
  message?: string;
}

interface ManagedUser extends Record<string, unknown> {
  id: string;

  name: string;
  email: string;
  phone: string;
  city: string;

  serviceCategory: string;
  experience: string;

  role: string;
  joined: string;
  status: string;

  verificationStatus: string;
  isProfileComplete: boolean;

  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  branchName: string;
  accountType: string;

  upiId: string;
  preferredPayment: string;

  adminNote: string;
  verifiedAt: string;
}

/* ================================
   REUSABLE COMPONENTS
================================ */

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) => (
  <div className="min-w-0">
    <p className="text-xs text-gray-400">
      {label}
    </p>

    <p className="mt-1 break-words text-sm font-medium text-gray-800">
      {value || "Not provided"}
    </p>
  </div>
);

const Section = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section className="rounded-xl border border-gray-100 p-5">

    <div className="mb-5 flex items-center gap-2">
      <span className="text-gray-500">
        {icon}
      </span>

      <h3 className="font-semibold text-gray-900">
        {title}
      </h3>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {children}
    </div>

  </section>
);

/* ================================
   MAIN COMPONENT
================================ */

const Users = () => {
  const [users, setUsers] = useState<ManagedUser[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedUser, setSelectedUser] =
    useState<ManagedUser | null>(null);

  /* ================================
     FETCH USERS
  ================================ */

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/v1/admin/users`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result: UsersResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to fetch users."
        );
      }

      const userList: ApiUser[] = Array.isArray(result.data)
        ? result.data
        : result.data?.users || result.users || [];

      const formattedUsers: ManagedUser[] = userList.map((user) => {
        const profile = user.profile || user.userProfile || {};

        return {
          id: user.id,

          name:
            profile.fullName ||
            user.fullName ||
            user.name ||
            user.email ||
            "N/A",

          email: user.email || "N/A",

          phone: profile.phone || user.phone || "N/A",

          city: profile.city || "N/A",

          serviceCategory: profile.serviceCategory || "N/A",

          experience: profile.experience || "N/A",

          role: user.role || "USER",

          joined: user.createdAt
            ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "N/A",

          status:
            user.status ||
            user.accountStatus ||
            "ACTIVE",

          verificationStatus:
            profile.verificationStatus || "PENDING",

          isProfileComplete:
            profile.isProfileComplete ?? false,

          accountHolderName:
            profile.accountHolderName || "N/A",

          bankName:
            profile.bankName || "N/A",

          accountNumber:
            profile.accountNumber || "",

          ifscCode:
            profile.ifscCode || "N/A",

          branchName:
            profile.branchName || "N/A",

          accountType:
            profile.accountType || "N/A",

          upiId:
            profile.upiId || "N/A",

          preferredPayment:
            profile.preferredPayment || "N/A",

          adminNote:
            profile.adminNote || "N/A",

          verifiedAt: profile.verifiedAt
            ? new Date(profile.verifiedAt).toLocaleDateString("en-IN")
            : "Not verified",
        };
      });

      setUsers(formattedUsers);

    } catch (err) {
      console.error("Users API Error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );

    } finally {
      setLoading(false);
    }
  }, []);

  /* ================================
     INITIAL LOAD
  ================================ */

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  /* ================================
     CLOSE MODAL WITH ESCAPE
  ================================ */

  useEffect(() => {
    if (!selectedUser) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedUser(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedUser]);

  /* ================================
     LOADING
  ================================ */

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">

        <div className="text-center">

          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-black" />

          <p className="text-sm text-gray-500">
            Loading registered users...
          </p>

        </div>

      </div>
    );
  }

  /* ================================
     ERROR
  ================================ */

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">

        <h3 className="font-semibold text-red-700">
          Unable to load users
        </h3>

        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>

        <button
          onClick={fetchUsers}
          className="mt-4 rounded-lg bg-black px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>

      </div>
    );
  }

  /* ================================
     MAIN UI
  ================================ */

  return (
    <div className="space-y-5">

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-gray-200 bg-white p-5">

          <p className="text-sm text-gray-500">
            Total Registered Users
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {users.length}
          </h2>

        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">

          <p className="text-sm text-gray-500">
            Completed Profiles
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {users.filter((user) => user.isProfileComplete).length}
          </h2>

        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">

          <p className="text-sm text-gray-500">
            Pending Verification
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {
              users.filter(
                (user) => user.verificationStatus === "PENDING"
              ).length
            }
          </h2>

        </div>

      </div>

      {/* USERS MANAGEMENT TABLE */}

      <ManagementTable
        title="Users Management"
        description="Manage all registered users on the Widwork platform."

        data={users}

        columns={[
          { key: "name", label: "User" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone" },
          { key: "city", label: "City" },
          { key: "serviceCategory", label: "Service" },
          { key: "experience", label: "Experience" },
          { key: "role", label: "Role" },
          { key: "joined", label: "Joined Date" },
          { key: "verificationStatus", label: "Verification" },
        ]}

        searchKey="name"

        actionLabel=""

        viewLabel="View Profile"

        onView={(record) => {
          setSelectedUser(record as ManagedUser);
        }}
      />

      {/* PROFILE DETAILS MODAL */}

      {selectedUser && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6"

          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedUser(null);
            }
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"

            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">

              <div>

                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Widwork Admin
                </p>

                <h2
                  id="profile-modal-title"
                  className="mt-1 text-xl font-semibold text-gray-900"
                >
                  User Profile Details
                </h2>

              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                aria-label="Close profile"
              >
                <X size={21} />
              </button>

            </div>

            {/* MODAL BODY */}

            <div className="space-y-5 overflow-y-auto p-5 sm:p-7">

              {/* USER HEADER */}

              <div className="flex flex-col gap-4 rounded-xl bg-gray-50 p-5 sm:flex-row sm:items-center">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xl font-semibold text-white">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedUser.name}
                  </h3>

                  <p className="break-all text-sm text-gray-500">
                    {selectedUser.email}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">

                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700">
                      {selectedUser.role}
                    </span>

                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700">
                      {selectedUser.verificationStatus}
                    </span>

                  </div>

                </div>

              </div>

              {/* PERSONAL INFORMATION */}

              <Section
                title="Personal Information"
                icon={<User size={18} />}
              >

                <InfoItem
                  label="Full Name"
                  value={selectedUser.name}
                />

                <InfoItem
                  label="Email Address"
                  value={selectedUser.email}
                />

                <InfoItem
                  label="Phone Number"
                  value={selectedUser.phone}
                />

                <InfoItem
                  label="City"
                  value={selectedUser.city}
                />

                <InfoItem
                  label="Account Role"
                  value={selectedUser.role}
                />

                <InfoItem
                  label="Joined Date"
                  value={selectedUser.joined}
                />

                <InfoItem
                  label="Account Status"
                  value={selectedUser.status}
                />

              </Section>

              {/* PROFESSIONAL INFORMATION */}

              <Section
                title="Professional Information"
                icon={<BriefcaseBusiness size={18} />}
              >

                <InfoItem
                  label="Service Category"
                  value={selectedUser.serviceCategory}
                />

                <InfoItem
                  label="Experience"
                  value={selectedUser.experience}
                />

                <InfoItem
                  label="Profile Completed"
                  value={selectedUser.isProfileComplete ? "Yes" : "No"}
                />

                <InfoItem
                  label="Verification Status"
                  value={selectedUser.verificationStatus}
                />

                <InfoItem
                  label="Verified At"
                  value={selectedUser.verifiedAt}
                />

                <InfoItem
                  label="Admin Note"
                  value={selectedUser.adminNote}
                />

              </Section>

              {/* BANK INFORMATION */}

              <Section
                title="Bank Account Details"
                icon={<Building2 size={18} />}
              >

                <InfoItem
                  label="Account Holder"
                  value={selectedUser.accountHolderName}
                />

                <InfoItem
                  label="Bank Name"
                  value={selectedUser.bankName}
                />

                <InfoItem
  label="Account Number"
  value={selectedUser.accountNumber || "Not provided"}
/>

                <InfoItem
                  label="IFSC Code"
                  value={selectedUser.ifscCode}
                />

                <InfoItem
                  label="Branch Name"
                  value={selectedUser.branchName}
                />

                <InfoItem
                  label="Account Type"
                  value={selectedUser.accountType}
                />

              </Section>

              {/* PAYMENT INFORMATION */}

              <Section
                title="UPI & Payment Details"
                icon={<CreditCard size={18} />}
              >

                <InfoItem
                  label="UPI ID"
                  value={selectedUser.upiId}
                />

                <InfoItem
                  label="Preferred Payment Method"
                  value={selectedUser.preferredPayment}
                />

              </Section>

              {/* SECURITY NOTICE */}

              <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-blue-600"
                />

                <p className="text-xs leading-5 text-blue-700">
                  This information is available only to authorized
                  Widwork administrators. Bank account numbers are
                  masked for additional security.
                </p>

              </div>

            </div>

            {/* MODAL FOOTER */}

            <div className="flex justify-end border-t border-gray-100 p-4 sm:px-7">

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-black"
              >
                Close Profile
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Users;