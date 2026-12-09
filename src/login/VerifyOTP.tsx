import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "./auth.api";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(
    location.state?.email || "",
  );

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.verifyEmail({
        email,
        otp,
      });

      setSuccess(
        response.message || "Email verified successfully!",
      );

      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "OTP verification failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">
          Verify your email
        </h1>

        <p className="mt-2 text-gray-500">
          Enter the 6-digit OTP sent to your email.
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
            placeholder="Enter 6-digit OTP"
            className="auth-input text-center tracking-[0.5em]"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
          />

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {success && (
            <p className="text-sm text-green-600">{success}</p>
          )}

          <button disabled={loading} className="auth-button">
            {loading ? "Verifying..." : "Verify email"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="font-semibold">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}