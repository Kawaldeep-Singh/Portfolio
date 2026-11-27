"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Section 7 (Dark Obsidian): Contact section aligned to `w-[88%] max-w-7xl mx-auto`
 * with multi-accent contact cards and React Hook Form + Resend submission.
 */
const FREELANCE_SERVICES = [
  "Custom Website",
  "Mobile App (iOS/Android)",
  "Custom CRM & Admin",
  "Business Automation",
  "WhatsApp API Integration",
  "Cloud & DevOps",
];

export function Contact() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    const currentMsg = watch("message") || "";
    const prefix = `[Project Type: ${service}]\n`;
    if (!currentMsg.includes(prefix)) {
      setValue("message", `${prefix}${currentMsg.replace(/^\[Project Type: [^\]]+\]\n?/, "")}`);
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("idle");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data: { ok?: boolean; error?: string } = {};
      try {
        data = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        // non-json response
      }

      if (!res.ok || !data.ok) {
        setSubmitState("error");
        setServerError(data.error || `Failed to deliver message (${res.status}). Please try again.`);
        return;
      }

      setSubmitState("success");
      reset();
    } catch (err: unknown) {
      setSubmitState("error");
      const msg = err instanceof Error ? err.message : "Network error";
      setServerError(`Connection error: ${msg}. Please ensure your page is loaded from http://localhost:3000.`);
    }
  };

  return (
    <section
      id="contact"
      className="bg-dot-pattern-dark relative overflow-hidden bg-dark-bg py-20 text-dark-ink sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-brand/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-[88%] max-w-7xl">
        <div className="mb-12 space-y-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-dark-border bg-dark-surface px-3.5 py-1 shadow-card-dark">
            <BrandMark size="sm" />
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-brand-bright">
              06 // Get In Touch
            </p>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="font-display text-4xl font-bold tracking-tight text-dark-ink sm:text-6xl"
          >
            Let&apos;s engineer your next{" "}
            <span className="text-brand-bright">production platform</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact details */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-dark-muted">
              Looking for a Full Stack Developer, Next.js Specialist, or Team Lead to architect
              and ship your next product? Drop a message or reach out directly.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 rounded-2xl border border-dark-border bg-dark-surface p-4 shadow-card-dark transition hover:border-brand/60 hover:shadow-brand-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-bright">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-dark-muted">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-dark-ink">{siteConfig.email}</p>
                </div>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-dark-border bg-dark-surface p-4 shadow-card-dark transition hover:border-accent-emerald/60 hover:shadow-emerald-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-emerald/15 text-accent-emerald">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-dark-muted">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-dark-ink">{siteConfig.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-dark-border bg-dark-surface p-4 shadow-card-dark">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-amber/15 text-accent-amber">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-dark-muted">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-dark-ink">{siteConfig.location}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2 rounded-full border border-dark-border bg-dark-surface px-5 py-2.5 text-sm font-semibold text-dark-ink transition hover:border-brand hover:text-brand-bright"
              >
                <Linkedin className="h-4 w-4 text-brand-bright" />
                <span>LinkedIn</span>
              </MagneticButton>

              <MagneticButton
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2 rounded-full border border-dark-border bg-dark-surface px-5 py-2.5 text-sm font-semibold text-dark-ink transition hover:border-accent-amber hover:text-accent-amber"
              >
                <Github className="h-4 w-4 text-accent-amber" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-dark-border bg-dark-surface p-4 shadow-card-dark sm:rounded-3xl sm:p-8 min-[400px]:p-6">
              <AnimatePresence mode="wait">
                {submitState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[340px] flex-col items-center justify-center space-y-4 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-brand/40 bg-brand/15 text-brand-bright shadow-brand-glow"
                    >
                      <CheckCircle2 className="h-8 w-8" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-dark-ink">
                      Message sent
                    </h3>
                    <p className="max-w-sm text-sm text-dark-muted">
                      Thanks for reaching out. Kawaldeep will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState("idle")}
                      className="mt-2 rounded-full border border-dark-border bg-dark-bg px-5 py-2 text-xs font-semibold text-dark-ink transition hover:border-brand"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-dark-muted"
                        >
                          <span>Your Name</span>
                          <span className="text-brand font-bold">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="Kawaldeep Singh"
                          {...register("name", {
                            required: "Name is required",
                            minLength: { value: 2, message: "Enter at least 2 characters" },
                          })}
                          className="w-full rounded-xl border border-dark-border bg-dark-bg px-4 py-3 text-sm text-dark-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                        {errors.name && (
                          <p className="text-xs text-brand">{errors.name.message}</p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-dark-muted"
                        >
                          <span>Phone Number</span>
                          <span className="text-brand font-bold">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          placeholder="+91 90536 08395"
                          {...register("phone", {
                            required: "Phone number is required",
                            pattern: {
                              value: /^[0-9+\-\s()]{8,20}$/,
                              message: "Enter a valid phone number (at least 8 digits)",
                            },
                          })}
                          className="w-full rounded-xl border border-dark-border bg-dark-bg px-4 py-3 text-sm text-dark-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                        {errors.phone && (
                          <p className="text-xs text-brand">{errors.phone.message}</p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5 sm:col-span-2">
                        <label
                          htmlFor="contact-email"
                          className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-dark-muted"
                        >
                          <span>Email Address</span>
                          <span className="text-brand font-bold">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="you@company.com"
                          {...register("email", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Enter a valid email address",
                            },
                          })}
                          className="w-full rounded-xl border border-dark-border bg-dark-bg px-4 py-3 text-sm text-dark-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25"
                        />
                        {errors.email && (
                          <p className="text-xs text-brand">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Quick Freelance Project Type Selector */}
                    <div className="space-y-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-dark-muted">
                        Select Project Type (Optional)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {FREELANCE_SERVICES.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => handleSelectService(s)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                              selectedService === s
                                ? "border-brand bg-brand text-white shadow-brand-glow"
                                : "border-dark-border bg-dark-bg text-dark-muted hover:border-brand/40 hover:text-dark-ink"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message / Project Details */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-dark-muted"
                      >
                        <span>Project Details</span>
                        <span className="text-brand font-bold">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell me about your product, timeline, or role..."
                        {...register("message", {
                          required: "Project details are required",
                          minLength: { value: 10, message: "Please write at least 10 characters" },
                        })}
                        className="w-full resize-none rounded-xl border border-dark-border bg-dark-bg px-4 py-3 text-sm text-dark-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25"
                      />
                      {errors.message && (
                        <p className="text-xs text-brand">{errors.message.message}</p>
                      )}
                    </div>

                    {submitState === "error" && serverError && (
                      <div className="rounded-xl border border-brand/40 bg-brand/15 px-4 py-3 text-xs text-brand">
                        {serverError}
                      </div>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:bg-brand-deep disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
