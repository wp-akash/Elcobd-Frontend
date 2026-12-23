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

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

/** True until a form endpoint is configured; nothing is sent in demo mode. */
export const isDemoMode = !endpoint;

/**
 * Posts the enquiry as JSON to NEXT_PUBLIC_CONTACT_ENDPOINT, which can be your
 * own API route or a form service such as Formspree.
 */
export async function sendEnquiry(values: Enquiry): Promise<void> {
  if (!endpoint) return;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Enquiry failed with status ${response.status}`);
}
