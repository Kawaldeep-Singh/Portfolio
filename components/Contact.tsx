"use client";

import React, { useEffect, useState } from "react";
import { useForm, type RegisterOptions } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { RiseText, Settle } from "@/components/Motion";
import { cn } from "@/lib/utils";

/** Fired by the Services list so the form opens with that project type chosen. */
export const SELECT_SERVICE = "portfolio:select-service";

const PROJECT_TYPES: { id: string; label: string }[] = [
  { id: "websites-web-apps", label: "Website or web app" },
  { id: "mobile-apps", label: "Mobile app" },
  { id: "custom-crm", label: "CRM or dashboard" },
  { id: "business-automation", label: "Automation" },
  { id: "whatsapp-integration", label: "WhatsApp integration" },
  { id: "cloud-devops", label: "Cloud and hosting" },
];

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const RULES = {
  name: {
    required: "Enter your name",
    minLength: { value: 2, message: "Name needs at least 2 characters" },
  },
  email: {
    required: "Enter your email address",
    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter an email like name@company.com" },
  },
  phone: {
    required: "Enter your phone number",
    pattern: { value: /^[0-9+\-\s()]{8,20}$/, message: "Enter at least 8 digits" },
  },
  message: {
    required: "Tell me a little about the project",
    minLength: { value: 10, message: "Write at least 10 characters" },
  },
} satisfies Record<keyof FormValues, RegisterOptions<FormValues>>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [type, setType] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  useEffect(() => {
    const onSelect = (e: Event) => {
      setStatus("idle");
      setType((e as CustomEvent<string>).detail);
    };
    window.addEventListener(SELECT_SERVICE, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE, onSelect);
  }, []);

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    const label = PROJECT_TYPES.find((t) => t.id === type)?.label;
    const message = label ? `[Project type: ${label}]\n${values.message}` : values.message;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Your message wasn’t sent. Try again, or email me directly.");
        setStatus("error");
        return;
      }
      reset();
      setType(null);
      setStatus("success");
    } catch {
      setServerError("Your message wasn’t sent. Check your connection and try again.");
      setStatus("error");
    }
  };

  const field = (name: keyof FormValues) => ({
    id: `contact-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    ...register(name, RULES[name]),
  });

  const label = (name: keyof FormValues, text: string) => (
    <label htmlFor={`contact-${name}`} className="mb-2 block font-semibold">
      {text}
    </label>
  );

  const error = (name: keyof FormValues) =>
    errors[name] && (
      <p id={`contact-${name}-error`} role="alert" className="mt-2 text-danger">
        {errors[name]?.message}
      </p>
    );

  return (
    <>
      {/* Transparent window: the stack reassembles into the K monogram here. */}
      <section
        id="contact"
        data-stage
        className="wrap flex min-h-[100svh] flex-col justify-end pb-12 pt-[50svh] side:min-h-[115vh] side:justify-center side:py-28"
      >
        <div className="side:w-[46%]">
          <RiseText
            text="Let’s build yours next"
            className="wide text-[clamp(2.5rem,6vw,6rem)] leading-[1] tracking-[-0.03em]"
          />
          <Settle delay={0.2} className="mt-7 flex flex-wrap gap-3">
            <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-pine">
              Message on WhatsApp
            </a>
            <a href={`mailto:${siteConfig.email}`} className="btn-line">
              Email me
            </a>
          </Settle>
        </div>
      </section>

      <section id="contact-form" className="bg-sheet py-section">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Settle className="lg:col-span-5">
            <h2 className="wide text-title">Send the details</h2>
            <p className="mt-4 max-w-[40ch] text-lead text-ink-soft">
              A few lines about the product, the timeline or the role is enough to start.
            </p>
            <ul className="mt-10 space-y-4 text-lg">
              <li>
                <a className="link font-semibold [overflow-wrap:anywhere]" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a className="link font-semibold" href={siteConfig.phoneHref}>
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-ink-soft">{siteConfig.location}</li>
            </ul>
          </Settle>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="sent"
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-lg bg-pine p-8 text-white md:p-12"
                >
                  <h3 className="wide text-title">Message sent</h3>
                  <p className="mt-3 max-w-[44ch] text-lead">
                    Thanks for writing. I&apos;ll get back to you within 24 to 48 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn mt-8 bg-gold text-ink hover:bg-white"
                  >
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-7"
                >
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      {label("name", "Name")}
                      <input type="text" autoComplete="name" className="field" {...field("name")} />
                      {error("name")}
                    </div>
                    <div>
                      {label("phone", "Phone")}
                      <input type="tel" autoComplete="tel" className="field" {...field("phone")} />
                      {error("phone")}
                    </div>
                  </div>
                  <div>
                    {label("email", "Email")}
                    <input type="email" autoComplete="email" className="field" {...field("email")} />
                    {error("email")}
                  </div>

                  <fieldset>
                    <legend className="mb-3 font-semibold">
                      Project type <span className="font-normal text-ink-soft">(optional)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {PROJECT_TYPES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={type === t.id}
                          onClick={() => setType(type === t.id ? null : t.id)}
                          className={cn(
                            "min-h-11 rounded-md border px-4 font-medium transition-colors duration-200",
                            type === t.id
                              ? "border-pine bg-pine text-white"
                              : "border-[#8A9C95] hover:border-ink hover:bg-paper"
                          )}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    {label("message", "About the project")}
                    <textarea rows={6} className="field resize-y" {...field("message")} />
                    {error("message")}
                  </div>

                  {status === "error" && (
                    <p role="alert" className="rounded-md border border-danger px-4 py-3 text-danger">
                      {serverError}
                    </p>
                  )}

                  <button type="submit" disabled={isSubmitting} className="btn-pine w-full disabled:opacity-60 sm:w-auto">
                    {isSubmitting && <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />}
                    {isSubmitting ? "Sending" : "Send message"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
