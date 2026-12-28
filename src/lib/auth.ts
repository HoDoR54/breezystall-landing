const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080"
).replace(/\/+$/, "");

const TENANT_APP_URL = (
  process.env.NEXT_PUBLIC_TENANT_APP_URL ?? "http://localhost:5174"
).replace(/\/+$/, "");

export interface TenantAuthUser {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: { id: string; name: string } | null;
  permissions: string[];
}

export interface TenantAuthSession {
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn: number | null;
  user: TenantAuthUser | null;
  requiresTwoFactor: boolean;
  twoFactorToken: string | null;
}

export class AuthRequestError extends Error {
  constructor(
    public status: number,
    public errorCode: string | undefined,
    message: string,
    public validationErrors?: Record<string, string>,
  ) {
    super(message);
  }
}

interface ApiErrorBody {
  message?: string;
  errorCode?: string;
  validationErrors?: Record<string, string>;
}

interface ApiSuccessBody<T> {
  data?: T;
}

export async function loginTenant(
  tenantSlug: string,
  email: string,
  password: string,
): Promise<TenantAuthSession> {
  const res = await fetch(`${BACKEND_URL}/api/v1/tenant/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tenantSlug, email, password }),
  });

  const body = (await res.json().catch(() => null)) as
    | (ApiSuccessBody<TenantAuthSession> & ApiErrorBody)
    | null;

  if (!res.ok) {
    throw new AuthRequestError(
      res.status,
      body?.errorCode,
      body?.message ?? "Login failed",
      body?.validationErrors,
    );
  }

  if (!body?.data) {
    throw new AuthRequestError(res.status, undefined, "Login failed");
  }

  return body.data;
}

export interface TenantSignupResponse {
  tenantSlug: string;
  session: TenantAuthSession;
}

export async function signupTenant(
  name: string,
  shopName: string,
  email: string,
  password: string,
): Promise<TenantSignupResponse> {
  const res = await fetch(`${BACKEND_URL}/api/v1/public/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, shopName, email, password }),
  });

  const body = (await res.json().catch(() => null)) as
    | (ApiSuccessBody<TenantSignupResponse> & ApiErrorBody)
    | null;

  if (!res.ok) {
    throw new AuthRequestError(
      res.status,
      body?.errorCode,
      body?.message ?? "Sign up failed",
      body?.validationErrors,
    );
  }

  if (!body?.data) {
    throw new AuthRequestError(res.status, undefined, "Sign up failed");
  }

  return body.data;
}

export function authErrorMessage(error: unknown): string {
  if (error instanceof AuthRequestError) {
    switch (error.errorCode) {
      case "TENANT_NOT_FOUND":
        return "Shop not found. Check the shop name.";
      case "TENANT_NOT_ACTIVE":
        return error.message || "This shop is not active.";
      case "AUTH_INVALID_CREDENTIALS":
      case "TENANT_USER_NOT_FOUND":
        return "Invalid email or password.";
      case "AUTH_ACCOUNT_DISABLED":
        return error.message || "This account is disabled.";
      case "VALIDATION_ERROR": {
        const first = Object.values(error.validationErrors ?? {})[0];
        if (first) return first;
        break;
      }
    }
    if (error.status === 404) return "Shop not found. Check the shop name.";
    if (error.status === 0 || error.status >= 500) {
      return "Cannot reach the server. Is the backend running?";
    }
  }
  return "Something went wrong. Please try again.";
}

function base64UrlEncodeJson(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * The tenant app keeps its session in its own origin's storage, so we hand
 * the login result over in the URL fragment (never sent to a server).
 */
export function tenantAppLoginUrl(
  tenantSlug: string,
  session: TenantAuthSession,
): string {
  const handoff = base64UrlEncodeJson({ tenantSlug, session });
  return `${TENANT_APP_URL}/login#handoff=${handoff}`;
}
