import { AuthRequestError } from "./auth";

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080"
).replace(/\/+$/, "");

interface ApiSuccessBody<T> {
  data?: T;
}

interface ApiErrorBody {
  message?: string;
  errorCode?: string;
  validationErrors?: Record<string, string>;
}

export interface DemoRequestInput {
  name: string;
  shopName: string;
  phone: string;
  email: string;
  message?: string;
}

export async function submitDemoRequest(
  input: DemoRequestInput,
): Promise<void> {
  const res = await fetch(`${BACKEND_URL}/api/v1/public/demo-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const body = (await res.json().catch(() => null)) as
    | (ApiSuccessBody<unknown> & ApiErrorBody)
    | null;

  if (!res.ok) {
    throw new AuthRequestError(
      res.status,
      body?.errorCode,
      body?.message ?? "Could not submit the demo request",
      body?.validationErrors,
    );
  }
}
