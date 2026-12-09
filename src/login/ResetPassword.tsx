import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "./auth.api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(
    location.state?.email || "",
  );

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 12) {
      setError("Password must contain at least 12 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await authApi.resetPassword({
        email,
        otp,
        newPassword,
      });

      navigate("/login", {
        state: { message: "Password reset successfully. Please login." },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Password reset failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold">
          Reset password
        </h1>

        <p className="mt-2 text-gray-500">
          Enter your OTP and choose a new password.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            required
            type="email"
            placeholder="Email address"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            required
            maxLength={6}
            inputMode="numeric"
            placeholder="6-digit OTP"
            className="auth-input"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
          />

          <input
            required
            minLength={12}
            maxLength={128}
            type="password"
            placeholder="New password"
            className="auth-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <input
            required
            type="password"
            placeholder="Confirm new password"
            className="auth-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button disabled={loading} className="auth-button">
            {loading ? "Resetting..." : "Reset password"}
          </button>
        </form>

        <Link
          to="/login"
          className="block mt-6 text-center text-sm font-semibold"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
}