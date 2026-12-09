import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "./auth.api";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await authApi.forgotPassword({ email });

      setMessage(
        response.message ||
          "If an account exists, a reset OTP has been sent.",
      );

      navigate("/reset-password", {
        state: { email },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Request failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold">
          Forgot password?
        </h1>

        <p className="mt-2 text-gray-500">
          Enter your registered email address to receive a reset OTP.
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

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {message && (
            <p className="text-sm text-green-600">{message}</p>
          )}

          <button disabled={loading} className="auth-button">
            {loading ? "Sending..." : "Send reset OTP"}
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