"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, CircleAlert, CircleCheck, Send } from "lucide-react";
import { contact, offerings } from "@/data/siteData";
import {
  enquiryFields,
  isDemoMode,
  sendEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";

const emptyEnquiry: Enquiry = { name: "", email: "", phone: "", subject: "", message: "" };

const inputs: { name: EnquiryField; label: string; type: string; autoComplete: string; wide?: boolean }[] = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", wide: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
];

const subjects = ["General enquiry", "Company profile", ...offerings.map(({ title }) => title)];

const buttonClass =
  "btn cursor-pointer bg-brand text-white hover:brightness-120 disabled:cursor-wait disabled:opacity-60";

export default function ContactForm() {
  const [values, setValues] = useState(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const trimmed = Object.fromEntries(
      enquiryFields.map((field) => [field, values[field].trim()]),
    ) as Enquiry;
    const nextErrors = validateEnquiry(trimmed);
    setErrors(nextErrors);

    const firstInvalid = enquiryFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendEnquiry(trimmed);
      setValues(emptyEnquiry);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-start py-8 outline-none">
        <CircleCheck className="size-12 text-steel" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-5 text-2xl">Thank you for your enquiry</h3>
        <p className="mt-2 mb-7 text-lg text-muted">
          {isDemoMode
            ? "Demo mode: the form works, but no message was sent. Connect a form endpoint to receive enquiries."
            : "Your message has been sent. Our team will reply as soon as possible."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClass}>
          Send another message
        </button>
      </div>
    );
  }

  const fieldProps = (name: EnquiryField) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    required: true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: `mt-2 block w-full min-h-13 rounded-xl border bg-white px-4 py-3 transition-colors hover:border-steel focus:border-steel focus:outline-2 focus:outline-offset-0 focus:outline-steel/30 ${
      errors[name] ? "border-red-600" : "border-slate-400"
    }`,
  });

  const subjectProps = fieldProps("subject");

  const errorMessage = (name: EnquiryField) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
        <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {errors[name]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-4 grid gap-6 sm:grid-cols-2">
      <p className="mb-2 text-lg text-muted sm:col-span-2">All fields are required.</p>
      {inputs.map(({ name, label, type, autoComplete, wide }) => (
        <div key={name} className={wide ? "sm:col-span-2" : undefined}>
          <label htmlFor={name} className="font-medium">
            {label}
          </label>
          <input type={type} autoComplete={autoComplete} {...fieldProps(name)} />
          {errorMessage(name)}
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor="subject" className="font-medium">
          What do you need?
        </label>
        <div className="relative">
          <select {...subjectProps} className={`${subjectProps.className} cursor-pointer appearance-none pr-12`}>
            <option value="" disabled>
              Choose a subject
            </option>
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
        {errorMessage("subject")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="font-medium">
          Message
        </label>
        <textarea rows={6} {...fieldProps("message")} />
        {errorMessage("message")}
      </div>
      {status === "error" && (
        <p role="alert" className="text-red-700 sm:col-span-2">
          Your message could not be sent. Please try again, or email us at {contact.emails[0]}.
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className={`w-full sm:w-auto ${buttonClass}`}>
          {status === "sending" ? "Sending…" : "Send Message"}
          <Send className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
