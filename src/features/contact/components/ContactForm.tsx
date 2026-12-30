"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Mail,
} from "lucide-react";
import {
  contactSchema,
  type ContactFormInput,
  type ContactFormValues,
} from "@/features/contact/schemas/contactSchema";
import type { ContactApiResponse } from "@/features/contact/types";
import { SERVICES } from "@/data/services";
import { BUDGET_RANGES, SITE_CONFIG, TIMELINE_OPTIONS } from "@/lib/constants";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  defaultProjectType?: string;
}

const PROJECT_TYPE_OPTIONS = [
  ...SERVICES.map((s) => s.shortTitle),
  "Not sure yet",
];

function buildMailtoHref(values: {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  description?: string;
}): string {
  const subject = `Project enquiry — ${values.projectType || "Website / Web App"}${
    values.name ? ` (${values.name})` : ""
  }`;
  const bodyLines = [
    `Hi ${SITE_CONFIG.founderName},`,
    "",
    values.description || "I'd like to discuss a potential project.",
    "",
    "---",
    values.name ? `Name: ${values.name}` : "",
    values.email ? `Reply email: ${values.email}` : "",
    values.projectType ? `Project type: ${values.projectType}` : "",
    values.budget ? `Budget range: ${values.budget}` : "",
    values.timeline ? `Timeline: ${values.timeline}` : "",
  ].filter(Boolean);

  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

export function ContactForm({ defaultProjectType }: ContactFormProps) {
  const initialType =
    defaultProjectType &&
    PROJECT_TYPE_OPTIONS.some(
      (opt) => opt.toLowerCase() === defaultProjectType.toLowerCase()
    )
      ? PROJECT_TYPE_OPTIONS.find(
          (opt) => opt.toLowerCase() === defaultProjectType.toLowerCase()
        ) || PROJECT_TYPE_OPTIONS[0]
      : PROJECT_TYPE_OPTIONS[0];

  const [submission, setSubmission] = useState<{
    referenceId: string;
    deliveryMode: "email" | "demo_log";
    message: string;
    values: ContactFormValues;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: initialType,
      budget: "Not sure yet",
      timeline: "Flexible / Exploring",
      description: "",
      website: "",
    },
  });

  const selectedName = useWatch({ control, name: "name" });
  const selectedEmail = useWatch({ control, name: "email" });
  const selectedType = useWatch({ control, name: "projectType" });
  const selectedBudget = useWatch({ control, name: "budget" });
  const selectedTimeline = useWatch({ control, name: "timeline" });
  const selectedDescription = useWatch({ control, name: "description" });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        setServerError(
          data.message ||
            `Something prevented your message from sending. You can email ${SITE_CONFIG.email} directly.`
        );
        return;
      }

      setSubmission({
        referenceId: data.referenceId,
        deliveryMode: data.deliveryMode,
        message: data.message,
        values,
      });
    } catch {
      setServerError(
        `Unable to reach the server right now. Please email ${SITE_CONFIG.email} directly.`
      );
    }
  }

  function handleReset() {
    setSubmission(null);
    setServerError(null);
    reset({
      name: "",
      email: "",
      projectType: initialType,
      budget: "Not sure yet",
      timeline: "Flexible / Exploring",
      description: "",
      website: "",
    });
  }

  const liveMailtoHref = buildMailtoHref({
    name: selectedName,
    email: selectedEmail,
    projectType: selectedType,
    budget: selectedBudget,
    timeline: selectedTimeline,
    description: selectedDescription,
  });

  return (
    <AnimatePresence mode="wait">
      {submission ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          role="status"
          aria-live="polite"
          className="border border-rule-strong bg-paper-elevated p-8 sm:p-10 space-y-6"
        >
          <div className="flex items-center gap-3 text-accent">
            <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.14em]">
              {submission.deliveryMode === "email"
                ? "Message Sent"
                : "Details Captured"}
            </span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">
            {submission.deliveryMode === "email"
              ? "Thanks — I've received your project note."
              : "One quick step to deliver straight to my inbox."}
          </h3>

          <p className="text-[15px] text-ink-secondary leading-relaxed">
            {submission.message}
          </p>

          <div className="border-y border-rule py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <span className="text-ink-tertiary uppercase tracking-[0.1em]">
              Reference ID
            </span>
            <span className="text-ink font-medium">{submission.referenceId}</span>
          </div>

          {submission.deliveryMode === "demo_log" ? (
            <div className="space-y-4">
              <a
                href={buildMailtoHref(submission.values)}
                className="inline-flex items-center justify-center gap-2.5 bg-accent text-paper px-6 py-4 font-mono text-xs uppercase tracking-[0.1em] hover:bg-accent-hover transition-colors w-full sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email App ({SITE_CONFIG.email})</span>
              </a>
              <p className="text-xs text-ink-tertiary leading-relaxed">
                This preview environment validates submissions without sending
                automated email yet. Clicking above opens your email app with
                every detail already filled in so your enquiry reaches{" "}
                <span className="text-ink">{SITE_CONFIG.email}</span> directly.
              </p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-accent transition-colors cursor-pointer pt-2"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send another message</span>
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
          className="space-y-7"
        >
          {/* Honeypot field — hidden from humans & screen readers */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {/* Name & Email Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary"
              >
                01 / Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                {...register("name")}
                className={cn(
                  "w-full bg-transparent border-b py-3 text-base text-ink placeholder:text-ink-tertiary/60 focus:outline-none focus:border-accent transition-colors rounded-none",
                  errors.name ? "border-accent" : "border-rule-strong"
                )}
              />
              {errors.name ? (
                <p id="name-error" className="text-xs text-accent font-mono">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary"
              >
                02 / Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@business.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                className={cn(
                  "w-full bg-transparent border-b py-3 text-base text-ink placeholder:text-ink-tertiary/60 focus:outline-none focus:border-accent transition-colors rounded-none",
                  errors.email ? "border-accent" : "border-rule-strong"
                )}
              />
              {errors.email ? (
                <p id="email-error" className="text-xs text-accent font-mono">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
          </div>

          {/* Project Type Chips */}
          <fieldset className="space-y-3">
            <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
              03 / What are you looking to build? *
            </legend>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPE_OPTIONS.map((option) => {
                const active = selectedType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setValue("projectType", option, { shouldValidate: true })
                    }
                    aria-pressed={active}
                    className={cn(
                      "px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer min-h-10",
                      active
                        ? "bg-ink text-paper border-ink"
                        : "bg-transparent text-ink-secondary border-rule-strong hover:border-ink hover:text-ink"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {errors.projectType ? (
              <p className="text-xs text-accent font-mono">
                {errors.projectType.message}
              </p>
            ) : null}
          </fieldset>

          {/* Project Description — positioned before optional fields to lower friction */}
          <div className="space-y-2">
            <label
              htmlFor="contact-description"
              className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary"
            >
              04 / Tell me briefly about your project *
            </label>
            <textarea
              id="contact-description"
              rows={4}
              placeholder="A sentence or two is plenty — e.g., what your business does, what needs building or fixing, and any helpful links."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "desc-error" : undefined}
              {...register("description")}
              className={cn(
                "w-full bg-paper-elevated/60 border p-4 text-base text-ink placeholder:text-ink-tertiary/65 focus:outline-none focus:border-accent transition-colors rounded-none resize-y min-h-[120px]",
                errors.description ? "border-accent" : "border-rule-strong"
              )}
            />
            {errors.description ? (
              <p id="desc-error" className="text-xs text-accent font-mono">
                {errors.description.message}
              </p>
            ) : null}
          </div>

          {/* Optional Budget & Timeline */}
          <div className="grid grid-cols-1 gap-6 pt-2 border-t border-rule">
            <fieldset className="space-y-2.5">
              <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
                05 / Rough Budget <span className="normal-case tracking-normal">(optional)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {BUDGET_RANGES.map((range) => {
                  const active = selectedBudget === range;
                  return (
                    <button
                      key={range}
                      type="button"
                      onClick={() =>
                        setValue("budget", range, { shouldValidate: true })
                      }
                      aria-pressed={active}
                      className={cn(
                        "px-3.5 py-2 border font-mono text-xs transition-colors cursor-pointer min-h-10",
                        active
                          ? "bg-accent text-paper border-accent"
                          : "bg-transparent text-ink-secondary border-rule-strong hover:border-ink hover:text-ink"
                      )}
                    >
                      {range}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
                06 / Ideal Timing <span className="normal-case tracking-normal">(optional)</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TIMELINE_OPTIONS.map((option) => {
                  const active = selectedTimeline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setValue("timeline", option, { shouldValidate: true })
                      }
                      aria-pressed={active}
                      className={cn(
                        "px-4 py-2.5 border text-sm transition-colors cursor-pointer min-h-10 text-left",
                        active
                          ? "bg-ink text-paper border-ink"
                          : "bg-transparent text-ink-secondary border-rule-strong hover:border-ink hover:text-ink"
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 border border-accent bg-accent/5 px-4 py-3 text-sm text-accent"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          ) : null}

          {/* Submit Row + Direct Email Shortcut */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex items-center justify-center gap-3 bg-ink text-paper px-8 py-4 min-h-14 font-mono text-xs uppercase tracking-[0.12em] hover:bg-accent transition-colors duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                <span>
                  {isSubmitting ? "Sending..." : "Send project note"}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={liveMailtoHref}
                className="inline-flex items-center gap-2 border border-rule-strong px-5 py-4 min-h-14 font-mono text-[11px] uppercase tracking-[0.08em] text-ink hover:border-ink hover:bg-paper-elevated transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open in Email</span>
              </a>
            </div>
          </div>

          <p className="font-mono text-[11px] text-ink-tertiary">
            No spam · No obligation · Direct reply from {SITE_CONFIG.founderName}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
