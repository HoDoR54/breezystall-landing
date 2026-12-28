"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { submitDemoRequest } from "@/lib/demo";
import { authErrorMessage } from "@/lib/auth";
import { FormField } from "./form-field";
import { Reveal } from "./reveal";

const inputClass =
  "w-full rounded-md border border-line bg-panel-2 px-3.5 py-2.5 text-base text-foreground placeholder:text-muted/60 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500/40";

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    try {
      await submitDemoRequest({
        name: String(form.get("name") ?? ""),
        shopName: String(form.get("shopName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        email: String(form.get("email") ?? ""),
        message: String(form.get("message") ?? "") || undefined,
      });
      setSubmitted(true);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="demo" className="scroll-mt-16 border-t border-line">
      <div className="grid w-full gap-16 px-6 py-28 sm:px-12 sm:py-40 lg:grid-cols-2 lg:items-center lg:gap-28 lg:px-20">
        <Reveal>
          <div>
            <h2 className="font-serif text-5xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
              See chats become{" "}
              <em className="italic text-accent-300">orders</em>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-8 text-muted">
              Tell us about your shop and we&apos;ll show you how chat messages
              turn into confirmed orders, usually within one business day.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
        <div className="rounded-lg border border-line bg-panel p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <h3 className="font-serif text-2xl">Demo request received</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">
                Our team will contact you shortly to find a time that works.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="name" label="Your name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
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
                    placeholder="Shwe Sin Min Store"
                    className={inputClass}
                  />
                </FormField>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="phone" label="Phone number">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+95 9 ..."
                    className={inputClass}
                  />
                </FormField>
                <FormField id="email" label="Email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </FormField>
              </div>
              <FormField id="message" label="What does your shop sell?">
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="e.g. A grocery and household goods store with 3 staff"
                  className={inputClass}
                />
              </FormField>
              {error && (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-md bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Request my demo"}
              </button>
            </form>
          )}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
