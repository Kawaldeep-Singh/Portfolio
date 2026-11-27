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

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

/**
 * Contact section with animated headline, direct contact cards,
 * and React Hook Form + Resend API submission with success animation.
 */
export function Contact() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("idle");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setSubmitState("error");
        setServerError(data.error || "Failed to send message. Please email directly.");
        return;
      }

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
      setServerError("Network error while sending message. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-500 dark:text-cyan-400">
            06 // Get In Touch
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-6xl"
          >
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              amazing
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact details */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Looking for a Full Stack Developer, Next.js Specialist, or Team Lead to architect
              and ship your next product? Drop a message or reach out directly.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white/75 p-4 backdrop-blur-xl transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {siteConfig.email}
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white/75 p-4 backdrop-blur-xl transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500 dark:text-cyan-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {siteConfig.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white/75 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2 rounded-full border border-black/15 bg-white/75 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-cyan-400/60 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <Linkedin className="h-4 w-4 text-cyan-400" />
                <span>LinkedIn</span>
              </MagneticButton>

              <MagneticButton
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2 rounded-full border border-black/15 bg-white/75 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-violet-400/60 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <Github className="h-4 w-4 text-violet-400" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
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
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shadow-[0_0_32px_rgba(52,211,153,0.35)]"
                    >
                      <CheckCircle2 className="h-8 w-8" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                      Message Sent!
                    </h3>
                    <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-300">
                      Thanks for reaching out. Kawaldeep will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitState("idle")}
                      className="mt-2 rounded-full border border-black/15 px-5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-cyan-400/60 dark:border-white/15 dark:text-white"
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
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="Kawaldeep Singh"
                          {...register("name", {
                            required: "Name is required",
                            minLength: { value: 2, message: "Enter at least 2 characters" },
                          })}
                          className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/15 dark:bg-black/40 dark:text-white"
                        />
                        {errors.name && (
                          <p className="text-xs text-rose-500">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                        >
                          Email Address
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
                          className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/15 dark:bg-black/40 dark:text-white"
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-500">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell me about your product, timeline, or role..."
                        {...register("message", {
                          required: "Message is required",
                          minLength: { value: 10, message: "Please write at least 10 characters" },
                        })}
                        className="w-full resize-none rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/15 dark:bg-black/40 dark:text-white"
                      />
                      {errors.message && (
                        <p className="text-xs text-rose-500">{errors.message.message}</p>
                      )}
                    </div>

                    {submitState === "error" && serverError && (
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-500 dark:text-rose-300">
                        {serverError}
                      </div>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.35)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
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
