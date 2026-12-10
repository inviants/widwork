import { useState } from "react";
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
} from "lucide-react";

// Profile Form Type
type ProfileFormData = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  category: string;
  experience: string;

  // Bank Details
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  branchName: string;
  accountType: string;

  // UPI Details
  upiId: string;
  preferredPayment: string;
};

const Profile = () => {
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState<ProfileFormData>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    category: "",
    experience: "",

    // Bank Details
    accountHolder: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    branchName: "",
    accountType: "",

    // UPI Details
    upiId: "",
    preferredPayment: "",
  });

  // Handle Input Changes
  const handleChange = (
    field: keyof ProfileFormData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
  };

  // Save Profile
  const handleSave = () => {
    // Backend integration will be added later.
    setSaved(true);
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-50";

  const iconInputClass =
    "w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-3.5 text-[13px] text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-50";

  // Personal Information Fields
  const fields: {
    label: string;
    field: keyof ProfileFormData;
    icon: typeof User;
    placeholder: string;
  }[] = [
    {
      label: "Full Name",
      field: "fullName",
      icon: User,
      placeholder: "Enter your full name",
    },
    {
      label: "Email Address",
      field: "email",
      icon: Mail,
      placeholder: "Enter your email",
    },
    {
      label: "Mobile Number",
      field: "phone",
      icon: Phone,
      placeholder: "Enter your mobile number",
    },
    {
      label: "City",
      field: "city",
      icon: MapPin,
      placeholder: "Enter your city",
    },
    {
      label: "Professional Category",
      field: "category",
      icon: Briefcase,
      placeholder: "Enter your professional category",
    },
  ];

  // Bank Information Fields
  const bankFields: {
    label: string;
    field: keyof ProfileFormData;
    icon: typeof User;
    placeholder: string;
    type?: string;
  }[] = [
    {
      label: "Account Holder Name",
      field: "accountHolder",
      icon: User,
      placeholder: "Name as per bank account",
    },
    {
      label: "Bank Name",
      field: "bankName",
      icon: Landmark,
      placeholder: "Enter bank name",
    },
    {
      label: "Account Number",
      field: "accountNumber",
      icon: CreditCard,
      placeholder: "Enter bank account number",
    },
    {
      label: "IFSC Code",
      field: "ifscCode",
      icon: Building2,
      placeholder: "e.g. SBIN0001234",
    },
    {
      label: "Branch Name",
      field: "branchName",
      icon: MapPin,
      placeholder: "Enter branch name",
    },
  ];

  // Profile Initials
  const initials = formData.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-full min-w-0 space-y-6 pb-8 font-sans text-slate-800">

      {/* Page Header */}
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
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
        >
          {saved ? (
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

      {/* Profile Card */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">

        {/* Cover */}
        <div className="relative h-32 bg-gradient-to-r from-[#19335f] via-[#2050a0] to-[#2863e8] sm:h-36">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
        </div>

        {/* Profile Identity */}
        <div className="relative flex flex-col gap-4 border-b border-slate-100 px-5 pb-6 sm:flex-row sm:items-end sm:gap-5 sm:px-7">

          {/* Avatar */}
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

          {/* User Info */}
          <div className="pb-1">
            <h2 className="text-[18px] font-medium text-slate-900">
              {formData.fullName || "Your Name"}
            </h2>

            <p className="mt-1 text-[12px] text-slate-400">
              Widwork User
            </p>
          </div>

        </div>

        {/* Personal Information */}
        <div className="space-y-8 p-5 sm:p-7">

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
                        onChange={(e) =>
                          handleChange(item.field, e.target.value)
                        }
                        className={iconInputClass}
                      />

                    </div>

                  </div>
                );
              })}

              {/* Experience */}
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
                  onChange={(e) =>
                    handleChange("experience", e.target.value)
                  }
                  className={inputClass}
                />

              </div>

            </div>

          </section>

          {/* Bank Details */}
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
                        onChange={(e) =>
                          handleChange(item.field, e.target.value)
                        }
                        className={iconInputClass}
                      />

                    </div>

                  </div>
                );
              })}

              {/* Account Type */}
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
                  onChange={(e) =>
                    handleChange("accountType", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select account type</option>
                  <option value="Savings">Savings Account</option>
                  <option value="Current">Current Account</option>
                </select>

              </div>

            </div>

          </section>

          {/* UPI Details */}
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
                    onChange={(e) =>
                      handleChange("upiId", e.target.value)
                    }
                    className={iconInputClass}
                  />

                </div>

              </div>

              {/* Preferred Payment */}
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
                  onChange={(e) =>
                    handleChange("preferredPayment", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">Select payment method</option>
                  <option value="Bank Transfer">Bank Transfer (NEFT/IMPS)</option>
                  <option value="UPI">UPI</option>
                </select>

              </div>

            </div>

          </section>

          {/* Security Note */}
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

          {/* Bottom Note */}
          <div className="border-t border-slate-100 pt-5">
            <p className="text-[11px] leading-relaxed text-slate-400">
              Your profile and payment information help Widwork maintain
              accurate partner records and process commission payments.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;