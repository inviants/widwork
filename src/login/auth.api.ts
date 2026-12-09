import type {
  ApiResponse,
  AuthUser,
  RegisterPayload,
  LoginPayload,
  VerifyOtpPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "./auth.types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || "Something went wrong. Please try again.",
    );
  }

  return result as T;
}

export const authApi = {
  register(payload: RegisterPayload) {
    return request<ApiResponse>("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  verifyEmail(payload: VerifyOtpPayload) {
    return request<ApiResponse>("/api/v1/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  login(payload: LoginPayload) {
    return request<ApiResponse<{ user: AuthUser }>>(
      "/api/v1/auth/login",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    );
  },

  refresh() {
    return request<ApiResponse>("/api/v1/auth/refresh", {
      method: "POST",
    });
  },

  logout() {
    return request<ApiResponse>("/api/v1/auth/logout", {
      method: "POST",
    });
  },

  forgotPassword(payload: ForgotPasswordPayload) {
    return request<ApiResponse>("/api/v1/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  resetPassword(payload: ResetPasswordPayload) {
    return request<ApiResponse>("/api/v1/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getProfile() {
    return request<ApiResponse<AuthUser>>("/api/v1/users/me", {
      method: "GET",
    });
  },
};

export function extractUser(
  response: ApiResponse,
): AuthUser | null {
  const data = response.data as
    | { user?: AuthUser }
    | AuthUser
    | undefined;

  if (response.user) return response.user;

  if (data && "user" in data && data.user) {
    return data.user;
  }

  if (data && "id" in data && "email" in data) {
    return data as AuthUser;
  }

  return null;
}