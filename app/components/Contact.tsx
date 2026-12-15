"use client";

import { useState, type FormEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { track } from "../lib/analytics";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "loading" | "success" | "error";

type ContactProps = {
  recipient?: "bogielogistics@gmail.com" | "careers@bogie.in";
  sectionId?: string;
  heading?: string;
  successTitle?: string;
  successMessage?: string;
  /** Which form the GA4 generate_lead event reports. */
  leadForm?: "contact" | "careers";
};

export default function Contact({
  recipient = "bogielogistics@gmail.com",
  sectionId = "contact",
  heading = "Let's Get In Touch",
  successTitle = "Message sent!",
  successMessage = "We'll get back to you shortly.",
  leadForm = "contact",
}: ContactProps = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    // Honeypot: hidden from people, so only bots fill it in.
    const website = String(data.get("website") ?? "");

    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      setStatus("error");
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, recipient, website }),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
      track("generate_lead", { form: leadForm });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }

  return (
    <section id={sectionId} className="scroll-mt-16 bg-neutral-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">

          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight ">
            {heading}
          </h2>
        </AnimatedSection>

        <div className="mt-14">
          <AnimatedSection delay={0.1} className="w-full">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-neutral-100 sm:p-8"
            >
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light text-primary">
                    <Send size={24} />
                  </div>
                  <p className="mt-4 text-lg font-bold text-neutral-900">
                    {successTitle}
                  </p>
                  <p className="mt-1 text-sm text-neutral-600">
                    {successMessage}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Honeypot for spam bots: off-screen, skipped by keyboard and screen readers. */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                  >
                    <label>
                      Website
                      <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-neutral-700">
                      Name
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Your name"
                      disabled={status === "loading"}
                      className="rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-neutral-700">
                      Email
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      disabled={status === "loading"}
                      className="rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-sm font-medium text-neutral-700">
                      Message
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="How can we help?"
                      disabled={status === "loading"}
                      className="resize-none rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm font-medium text-red-600 sm:col-span-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 sm:col-span-2 sm:w-fit"
                  >
                    {status === "loading" ? (
                      <>
                        Sending...
                        <Loader2 size={16} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Send message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
