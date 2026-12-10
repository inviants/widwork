
import { useCallback, useEffect, useState } from "react";

import {
  Camera,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Save,
  User,
  CheckCircle2,
  Building2,
  CreditCard,
  Landmark,
  IndianRupee,
  Smartphone,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// ==========================================
// TYPES
// ==========================================

type ProfileFormData = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  category: string;
  experience: string;

  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  branchName: string;
  accountType: string;

  upiId: string;
  preferredPayment: string;
};

interface ProfileData {
  id: string;
  userId: string;

  fullName: string | null;
  phone: string | null;
  city: string | null;
  serviceCategory: string | null;
  experience: string | null;

  accountHolderName: string | null;
  bankName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
  branchName: string | null;
  accountType: "SAVINGS" | "CURRENT" | null;

  upiId: string | null;
  preferredPayment: "BANK_TRANSFER" | "UPI" | null;

  verificationStatus: string;
  isProfileComplete: boolean;

  user?: {
    email?: string;
  };
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ==========================================
// INITIAL FORM DATA
// ==========================================

const initialFormData: ProfileFormData = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  category: "",
  experience: "",

  accountHolder: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  branchName: "",
  accountType: "",

  upiId: "",
  preferredPayment: "",
};

// ==========================================
// API HELPER
// ==========================================

const apiRequest = async <T,>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({
    success: false,
    message: "Invalid server response",
  }));

  if (!response.ok) {
    throw new Error(
      result.message || `Request failed (${response.status})`
    );
  }

  return result as ApiResponse<T>;
};

// ==========================================
// COMPONENT
// ==========================================

const Profile = () => {
  const [saved, setSaved] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] =
    useState<ProfileFormData>(initialFormData);

  // ========================================
  // LOAD PROFILE
  // ========================================

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest<ProfileData>(
        "/api/v1/userprofile"
      );

      const profile = result.data;

      setFormData({
        fullName: profile.fullName || "",
        email: profile.user?.email || "",

        phone: profile.phone || "",
        city: profile.city || "",
        category: profile.serviceCategory || "",
        experience: profile.experience || "",

        accountHolder: profile.accountHolderName || "",
        bankName: profile.bankName || "",
        accountNumber: profile.accountNumber || "",
        ifscCode: profile.ifscCode || "",
        branchName: profile.branchName || "",
        accountType: profile.accountType || "",

        upiId: profile.upiId || "",
        preferredPayment: profile.preferredPayment || "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load profile"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  // ========================================
  // HANDLE INPUT CHANGES
  // ========================================

  const handleChange = (
    field: keyof ProfileFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
    setSuccessMessage("");
    setError("");
  };

  // ========================================
  // REMOVE EMPTY VALUES
  // ========================================

  const cleanData = (
    data: Record<string, string>
  ) => {
    return Object.fromEntries(
      Object.entries(data)
        .filter(([, value]) => value.trim() !== "")
        .map(([key, value]) => [key, value.trim()])
    );
  };

  // ========================================
  // SAVE PROFILE
  // ========================================

  const handleSave = async () => {
    try {
      setSaving(true);
      setSaved(false);

      setError("");
      setSuccessMessage("");

      // 1. PERSONAL INFORMATION

      const personalData = cleanData({
        fullName: formData.fullName,
        phone: formData.phone,
        city: formData.city,
        serviceCategory: formData.category,
        experience: formData.experience,
      });

      await apiRequest<ProfileData>(
  "/api/v1/userprofile/personal",
  {
    method: "PUT",
    body: JSON.stringify(personalData),
  }
);

      // 2. BANK DETAILS

      const bankData = cleanData({
        accountHolderName: formData.accountHolder,
        bankName: formData.bankName,
        accountNumber: formData.accountNumber,
        ifscCode: formData.ifscCode,
        branchName: formData.branchName,
        accountType: formData.accountType,
      });

      await apiRequest<ProfileData>(
  "/api/v1/userprofile/bank",
  {
    method: "PUT",
    body: JSON.stringify(bankData),
  }
);
      // 3. UPI DETAILS

      const upiData = cleanData({
        upiId: formData.upiId,
        preferredPayment: formData.preferredPayment,
      });

     await apiRequest<ProfileData>(
  "/api/v1/userprofile/upi",
  {
    method: "PUT",
    body: JSON.stringify(upiData),
  }
);

      // ALL REQUESTS SUCCESSFUL

      setSaved(true);
      setSuccessMessage("Profile updated successfully!");

      await loadProfile();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save profile"
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // INPUT STYLES
  // ========================================

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50";

  const iconInputClass =
    "w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3.5 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50";

  // ========================================
  // PERSONAL INFORMATION FIELDS
  // ========================================

  const fields = [
    {
      label: "Full Name",
      field: "fullName" as const,
      icon: User,
      placeholder: "Enter your full name",
    },
    {
      label: "Email Address",
      field: "email" as const,
      icon: Mail,
      placeholder: "Your registered email",
      disabled: true,
    },
    {
      label: "Mobile Number",
      field: "phone" as const,
      icon: Phone,
      placeholder: "Enter your mobile number",
    },
    {
      label: "City",
      field: "city" as const,
      icon: MapPin,
      placeholder: "Enter your city",
    },
    {
      label: "Professional Category",
      field: "category" as const,
      icon: Briefcase,
      placeholder: "Enter your professional category",
    },
  ];

  // ========================================
  // BANK INFORMATION FIELDS
  // ========================================

  const bankFields = [
    {
      label: "Account Holder Name",
      field: "accountHolder" as const,
      icon: User,
      placeholder: "Name as per bank account",
    },
    {
      label: "Bank Name",
      field: "bankName" as const,
      icon: Landmark,
      placeholder: "Enter bank name",
    },
    {
      label: "Account Number",
      field: "accountNumber" as const,
      icon: CreditCard,
      placeholder: "Enter bank account number",
    },
    {
      label: "IFSC Code",
      field: "ifscCode" as const,
      icon: Building2,
      placeholder: "e.g. SBIN0001234",
    },
    {
      label: "Branch Name",
      field: "branchName" as const,
      icon: MapPin,
      placeholder: "Enter branch name",
    },
  ];

  // ========================================
  // PROFILE INITIALS
  // ========================================

  const initials = formData.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Loader2 className="animate-spin" size={20} />
          Loading your profile...
        </div>
      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="w-full min-w-0 space-y-6 pb-8 font-sans text-slate-800">

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-[24px] font-medium tracking-tight text-slate-900">
            My Profile
          </h1>

          <p className="mt-1 text-[13px] text-slate-400">
            Manage your personal, professional and payment information.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Saving...
            </>
          ) : saved ? (
            <>
              <CheckCircle2 size={16} />
              Saved
            </>
          ) : (
            <>
              <Save size={16} />
              Save Changes
            </>
          )}
        </button>

      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* SUCCESS MESSAGE */}

      {successMessage && (
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* PROFILE CARD */}

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">

        {/* COVER */}

        <div className="relative h-32 bg-gradient-to-r from-[#19335f] via-[#2050a0] to-[#2863e8] sm:h-36">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
        </div>

        {/* PROFILE IDENTITY */}

        <div className="relative flex flex-col gap-4 border-b border-slate-100 px-5 pb-6 sm:flex-row sm:items-end sm:gap-5 sm:px-7">

          {/* AVATAR */}

          <div className="-mt-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-50 text-[23px] font-semibold text-blue-600 shadow-sm sm:-mt-11 sm:h-24 sm:w-24">

            {initials || <User size={30} />}

            <button
              type="button"
              title="Change profile photo"
              className="absolute ml-[58px] mt-[58px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 sm:ml-[68px] sm:mt-[68px]"
            >
              <Camera size={13} />
            </button>

          </div>

          {/* USER INFO */}

          <div className="pb-1">

            <h2 className="text-[18px] font-medium text-slate-900">
              {formData.fullName || "Your Name"}
            </h2>

            <p className="mt-1 text-[12px] text-slate-400">
              Widwork User
            </p>

          </div>

        </div>

        {/* FORM CONTENT */}

        <div className="space-y-8 p-5 sm:p-7">

          {/* PERSONAL INFORMATION */}

          <section>

            <div className="mb-6">

              <h3 className="text-[15px] font-medium text-slate-800">
                Personal Information
              </h3>

              <p className="mt-1 text-[12px] text-slate-400">
                Update your personal and professional details.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

              {fields.map((item) => {

                const Icon = item.icon;

                return (
                  <div key={item.field} className="min-w-0">

                    <label
                      htmlFor={item.field}
                      className="mb-2 block text-[11px] font-medium text-slate-600"
                    >
                      {item.label}
                    </label>

                    <div className="relative">

                      <Icon
                        size={16}
                        strokeWidth={1.8}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id={item.field}
                        type="text"
                        value={formData[item.field]}
                        placeholder={item.placeholder}
                        disabled={item.disabled || saving}
                        onChange={(e) =>
                          handleChange(item.field, e.target.value)
                        }
                        className={iconInputClass}
                      />

                    </div>

                  </div>
                );
              })}

              {/* EXPERIENCE */}

              <div className="min-w-0">

                <label
                  htmlFor="experience"
                  className="mb-2 block text-[11px] font-medium text-slate-600"
                >
                  Experience
                </label>

                <input
                  id="experience"
                  type="text"
                  value={formData.experience}
                  placeholder="e.g. 2 years"
                  disabled={saving}
                  onChange={(e) =>
                    handleChange("experience", e.target.value)
                  }
                  className={inputClass}
                />

              </div>

            </div>

          </section>

          {/* BANK DETAILS */}

          <section className="border-t border-slate-100 pt-7">

            <div className="mb-6 flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Landmark size={20} />
              </div>

              <div>

                <h3 className="text-[15px] font-medium text-slate-800">
                  Bank Account Details
                </h3>

                <p className="mt-1 text-[12px] text-slate-400">
                  Add your bank details to receive commission payments.
                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

              {bankFields.map((item) => {

                const Icon = item.icon;

                return (
                  <div key={item.field} className="min-w-0">

                    <label
                      htmlFor={item.field}
                      className="mb-2 block text-[11px] font-medium text-slate-600"
                    >
                      {item.label}
                    </label>

                    <div className="relative">

                      <Icon
                        size={16}
                        strokeWidth={1.8}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id={item.field}
                        type="text"
                        value={formData[item.field]}
                        placeholder={item.placeholder}
                        disabled={saving}
                        autoComplete="off"
                        onChange={(e) =>
                          handleChange(item.field, e.target.value)
                        }
                        className={iconInputClass}
                      />

                    </div>

                  </div>
                );
              })}

              {/* ACCOUNT TYPE */}

              <div>

                <label
                  htmlFor="accountType"
                  className="mb-2 block text-[11px] font-medium text-slate-600"
                >
                  Account Type
                </label>

                <select
                  id="accountType"
                  value={formData.accountType}
                  disabled={saving}
                  onChange={(e) =>
                    handleChange("accountType", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    Select account type
                  </option>

                  <option value="SAVINGS">
                    Savings Account
                  </option>

                  <option value="CURRENT">
                    Current Account
                  </option>

                </select>

              </div>

            </div>

          </section>

          {/* UPI DETAILS */}

          <section className="border-t border-slate-100 pt-7">

            <div className="mb-6 flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Smartphone size={20} />
              </div>

              <div>

                <h3 className="text-[15px] font-medium text-slate-800">
                  UPI & Payment Preferences
                </h3>

                <p className="mt-1 text-[12px] text-slate-400">
                  Add your UPI ID and choose your preferred payment method.
                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">

              {/* UPI ID */}

              <div>

                <label
                  htmlFor="upiId"
                  className="mb-2 block text-[11px] font-medium text-slate-600"
                >
                  UPI ID
                </label>

                <div className="relative">

                  <IndianRupee
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="upiId"
                    type="text"
                    value={formData.upiId}
                    placeholder="yourname@upi"
                    disabled={saving}
                    onChange={(e) =>
                      handleChange("upiId", e.target.value)
                    }
                    className={iconInputClass}
                  />

                </div>

              </div>

              {/* PREFERRED PAYMENT */}

              <div>

                <label
                  htmlFor="preferredPayment"
                  className="mb-2 block text-[11px] font-medium text-slate-600"
                >
                  Preferred Payment Method
                </label>

                <select
                  id="preferredPayment"
                  value={formData.preferredPayment}
                  disabled={saving}
                  onChange={(e) =>
                    handleChange("preferredPayment", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">
                    Select payment method
                  </option>

                  <option value="BANK_TRANSFER">
                    Bank Transfer (NEFT/IMPS)
                  </option>

                  <option value="UPI">
                    UPI
                  </option>

                </select>

              </div>

            </div>

          </section>

          {/* SECURITY NOTE */}

          <div className="flex items-start gap-3 rounded-lg border border-emerald-100 bg-emerald-50/50 p-4">

            <ShieldCheck
              size={19}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <div>

              <h4 className="text-[12px] font-medium text-emerald-800">
                Payment Information Security
              </h4>

              <p className="mt-1 text-[11px] leading-relaxed text-emerald-700/80">
                Your bank and UPI details should be stored securely.
                Never share your UPI PIN, ATM PIN, CVV, OTP or banking password.
              </p>

            </div>

          </div>

          {/* BOTTOM NOTE */}

          <div className="border-t border-slate-100 pt-5">

            <p className="text-[11px] leading-relaxed text-slate-400">
              Your profile and payment information help Widwork maintain
              accurate partner records and process commission payments.
            </p>

          </div>

          {/* BOTTOM SAVE BUTTON */}

          <div className="flex justify-end border-t border-slate-100 pt-5">

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}

            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
