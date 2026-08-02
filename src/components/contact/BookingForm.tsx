"use client";

import { useState, useEffect, cloneElement, isValidElement } from "react";
import type { ReactElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/data/site";

const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email"),
  visitType: z.string().min(1, "Select a visit type"),
  guests: z
    .string()
    .trim()
    .refine((v) => Number(v) >= 1 && Number(v) <= 30, "Enter number of guests"),
  arrivalDate: z.string().min(1, "Select an arrival date"),
  departureDate: z.string().min(1, "Select a departure date"),
  message: z.string().optional(),
});

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  visitType: string;
  guests: string;
  arrivalDate: string;
  departureDate: string;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  visitType: "",
  guests: "2",
  arrivalDate: "",
  departureDate: "",
  message: "",
};

const visitTypes = ["Day Picnic", "Overnight Stay", "Group / Corporate Outing"];

function buildBookingMessage(data: FormState) {
  return [
    "Hi Khaam Siraa Resort! I'd like to plan a visit.",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Visit Type: ${data.visitType}`,
    `Guests: ${data.guests}`,
    `Arrival: ${data.arrivalDate}`,
    `Departure: ${data.departureDate}`,
    data.message ? `Message: ${data.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormState;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    const link = buildWhatsAppLink(buildBookingMessage(form));
    setWhatsappLink(link);
    setSubmitted(true);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-success)]/10">
          <CheckCircle2 className="h-9 w-9 text-[var(--color-success)]" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--color-secondary)]">
          Your Escape Is Taking Shape
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
          Thank you, {form.fullName.split(" ")[0]}. We&rsquo;ve opened WhatsApp with your
          details — hit send there and we&rsquo;ll confirm within a few hours.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#075E54] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-secondary)] transition-colors hover:bg-[var(--color-background)]"
          >
            <Phone className="h-4 w-4" />
            Call Us Instead
          </a>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm(initialState);
          }}
          className="mt-6 text-xs font-medium text-[var(--color-muted)] underline underline-offset-4 hover:text-[var(--color-primary)]"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" error={errors.fullName}>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </Field>

        <Field id="phone" label="Phone Number" error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@email.com"
            className={inputClass}
          />
        </Field>

        <Field id="visitType" label="Visit Type" error={errors.visitType}>
          <select
            value={form.visitType}
            onChange={(e) => update("visitType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select visit type</option>
            {visitTypes.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </Field>

        <Field id="guests" label="Number Of Guests" error={errors.guests}>
          <input
            type="number"
            min={1}
            max={30}
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field id="arrivalDate" label="Arrival Date" error={errors.arrivalDate}>
          <input
            type="date"
            value={form.arrivalDate}
            onChange={(e) => update("arrivalDate", e.target.value)}
            min={minDate}
            className={inputClass}
          />
        </Field>

        <Field id="departureDate" label="Departure Date" error={errors.departureDate}>
          <input
            type="date"
            value={form.departureDate}
            onChange={(e) => update("departureDate", e.target.value)}
            min={form.arrivalDate || minDate}
            className={inputClass}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="message" label="Message (optional)">
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Special occasion, dietary needs, accessibility, or anything else we should know"
              rows={4}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-lg active:scale-[0.98]"
      >
        Begin Your Escape
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/70 outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white focus:ring-2 focus:ring-[var(--color-primary)]/20";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactElement<{
    id?: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }>;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[var(--color-secondary)]">
        {label}
      </label>
      {isValidElement(children)
        ? cloneElement(children, {
            id,
            "aria-invalid": !!error,
            "aria-describedby": error ? errorId : undefined,
          })
        : children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-xs font-medium text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
