import type { Metadata } from "next";
import { getCmsHome } from "@/lib/cms";
import { AuthForm } from "@/components/landing/auth-form";

export const metadata: Metadata = {
  title: "Log in",
};

export default async function LoginPage() {
  const home = await getCmsHome();
  return <AuthForm mode="login" home={home} />;
}
