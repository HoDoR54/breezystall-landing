"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import type { CmsHome } from "@/lib/cms";
import {
  authErrorMessage,
  loginTenant,
  signupTenant,
  tenantAppLoginUrl,
} from "@/lib/auth";
import type { TenantAuthSession } from "@/lib/auth";
import { FormField } from "./form-field";

const inputClass =
  "w-full rounded-md border border-line bg-panel-2 px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500/40";

const submitClass =
  "w-full rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90";

export function AuthForm({
  mode,
  home,
}: {
  mode: "login" | "signup";
  home: CmsHome | null;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isLogin = mode === "login";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    setPending(true);
    setError(null);
    // Open the tab synchronously so popup blockers don't eat it after the
    // async call; it's blank until the session handoff URL is ready.
    const newTab = window.open("", "_blank");
    try {
      let tenantSlug: string;
      let session: TenantAuthSession;
      if (isLogin) {
        tenantSlug = String(data.get("shop") ?? "").trim();
        session = await loginTenant(tenantSlug, email, password);
      } else {
        const result = await signupTenant(
          String(data.get("name") ?? "").trim(),
          String(data.get("shopName") ?? "").trim(),
          email,
          password,
        );
        tenantSlug = result.tenantSlug;
        session = result.session;
      }
      const url = tenantAppLoginUrl(tenantSlug, session);
      if (newTab) {
        newTab.location.href = url;
      } else {
        window.location.assign(url);
      }
      setPending(false);
    } catch (err) {
      newTab?.close();
      setError(authErrorMessage(err));
      setPending(false);
    }
  }

  return (
    <section className="grid min-h-svh lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]">
      <div className="relative hidden lg:flex lg:flex-col lg:justify-center">
        <Link
          href="/"
          className="absolute left-20 top-24 flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="px-20">
          <h1 className="font-serif text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            {home?.headline ?? "Chat orders,"}
            <br />
            <em className="italic text-accent-300">
              {home?.headlineAccent ?? "ready to confirm."}
            </em>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-8 text-muted">
            {home?.subheadline ??
              "BreezyStall reads your shop's chats in Burmese or mixed Burmese-English, drafts the order, and updates stock when staff confirm."}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center px-6 pb-16 pt-28 sm:px-12 lg:pl-10 lg:pr-20">
        <div className="w-full max-w-md rounded-lg border border-line bg-panel p-6 sm:p-8">
            <div className="mb-6">
                <h1 className="font-serif text-3xl">
                  {isLogin ? "Log in to BreezyStall" : "Create your account"}
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {isLogin
                    ? "Sign in to manage your shop's orders."
                    : "Start turning chat messages into orders."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {isLogin && (
                  <FormField id="shop" label="Shop">
                    <input
                      id="shop"
                      name="shop"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="your-shop"
                      className={inputClass}
                    />
                  </FormField>
                )}

                {!isLogin && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField id="name" label="Your name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Daw Khin Mar"
                        className={inputClass}
                      />
                    </FormField>
                    <FormField id="shopName" label="Shop name">
                      <input
                        id="shopName"
                        name="shopName"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Shwe Sin Min Store"
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                )}

                <FormField id="email" label="Email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </FormField>

                <FormField id="password" label="Password">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={isLogin ? undefined : 8}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                </FormField>

                {isLogin && (
                  <div className="text-right">
                    <Link
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-brand-400"
                    >
                      Forgot password?
                    </Link>
                  </div>
                )}

                {error && (
                  <p role="alert" className="text-sm text-red-400">
                    {error}
                  </p>
                )}

                <button type="submit" className={submitClass} disabled={pending}>
                  {pending
                    ? isLogin
                      ? "Logging in…"
                      : "Creating account…"
                    : isLogin
                      ? "Log in"
                      : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-muted">
                {isLogin ? "New to BreezyStall?" : "Already have an account?"}{" "}
                <Link
                  href={isLogin ? "/signup" : "/login"}
                  className="font-medium text-brand-400 transition-colors hover:text-brand-500"
                >
                  {isLogin ? "Sign up" : "Log in"}
                </Link>
              </p>
        </div>
      </div>
    </section>
  );
}
