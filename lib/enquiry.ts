import { getVisitorDetails } from "@/lib/visitor";

export const enquiryFields = ["name", "email", "phone", "subject", "message"] as const;

export type EnquiryField = (typeof enquiryFields)[number];
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const phoneDigits = values.phone.replace(/\D/g, "").length;

  if (values.name.length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }
  if (!/^[+\d\s().-]+$/.test(values.phone) || phoneDigits < 7 || phoneDigits > 15) {
    errors.phone = "Enter a valid phone number, including the country code.";
  }
  if (values.subject.length < 3) errors.subject = "Choose a subject.";
  if (values.message.length < 10) errors.message = "Enter a message of at least 10 characters.";
  return errors;
}

// These three are public by design: the browser sends them with every enquiry.
// Never put the EmailJS private key here.
const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_h0asc5x";
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_pdkrycb";
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "1kWxITTh8aT0wdrK2";

/** True until EmailJS is configured; nothing is sent in demo mode. */
export const isDemoMode = !serviceId || !templateId || !publicKey;

/**
 * Sends the enquiry by email through EmailJS. The email layout is kept in
 * emails/enquiry-template.html and has to be pasted into the EmailJS dashboard.
 */
export async function sendEnquiry(values: Enquiry): Promise<void> {
  if (isDemoMode) return;
  const visitor = await getVisitorDetails();
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: { ...values, ...visitor },
    }),
  });
  if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`);
}
