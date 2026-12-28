import type { Metadata } from "next";
import { getCmsHome } from "@/lib/cms";
import { AuthForm } from "@/components/landing/auth-form";

export const metadata: Metadata = {
  title: "Sign up",
};

export default async function SignupPage() {
  const home = await getCmsHome();
  return <AuthForm mode="signup" home={home} />;
}
