import { Camera, Mail, Phone, ShieldCheck, User } from "lucide-react";

const Profile = () => {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="mt-1 text-sm text-[#8a94a6]">
          Manage your administrator profile information.
        </p>
      </div>

      <div className="rounded-xl border border-[#edf0f4] bg-white p-6">
        <div className="flex flex-col gap-5 border-b border-[#edf0f4] pb-6 sm:flex-row sm:items-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-2xl font-bold text-blue-600">
            A
            <button className="absolute -bottom-1 -right-1 rounded-full border-2 border-white bg-blue-600 p-2 text-white">
              <Camera size={13} />
            </button>
          </div>

          <div>
            <h2 className="text-lg font-bold">Administrator</h2>
            <p className="mt-1 text-sm text-[#8a94a6]">
              admin@widwork.com
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              <ShieldCheck size={13} /> Super Admin
            </span>
          </div>
        </div>

        <form className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Full Name</label>
            <div className="flex items-center gap-3 rounded-lg border border-[#edf0f4] px-3">
              <User size={17} className="text-[#8a94a6]" />
              <input
                defaultValue="Administrator"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Email Address</label>
            <div className="flex items-center gap-3 rounded-lg border border-[#edf0f4] px-3">
              <Mail size={17} className="text-[#8a94a6]" />
              <input
                defaultValue="admin@widwork.com"
                type="email"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Phone Number</label>
            <div className="flex items-center gap-3 rounded-lg border border-[#edf0f4] px-3">
              <Phone size={17} className="text-[#8a94a6]" />
              <input
                defaultValue="+91 9876543210"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Role</label>
            <input
              value="Super Administrator"
              disabled
              className="w-full rounded-lg border border-[#edf0f4] bg-gray-50 px-3 py-3 text-sm text-gray-500"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;