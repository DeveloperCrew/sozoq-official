import type { ContactFormErrors, ContactFormValues } from "@/types";
import { EMAIL_RE, PHONE_RE } from "@/lib/validation";

export const EMPTY: ContactFormValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};
/* keeps digits only; drops a leading 91 (from +91 autofill/paste); max 10 */
export const toPhoneDigits = (raw: string) => {
  let d = raw.replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  return d.slice(0, 10);
};

/* which fields live on which step (used to jump to the step with an error) */
export const STEP_FIELDS: (keyof ContactFormValues)[][] = [
  ["name", "phone", "email"],
  ["service"],
  ["message"],
];
export const LAST_STEP = STEP_FIELDS.length - 1;

export function validate(v: ContactFormValues): ContactFormErrors {
  const e: ContactFormErrors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  const phone = v.phone.trim();
  if (!PHONE_RE.test(phone)) {
    e.phone = "Please enter a valid 10-digit mobile number.";
  }
  // email is required and can only come from the Google account chooser
  if (!v.email.trim()) {
    e.email = "Please select your Google account.";
  } else if (!EMAIL_RE.test(v.email.trim())) {
    e.email = "Please select a valid Google account.";
  }
  if (!v.service) e.service = "Please select a service.";
  return e;
}

/* first step that contains an error */
export function firstStepWithError(errors: ContactFormErrors) {
  const i = STEP_FIELDS.findIndex((keys) => keys.some((k) => errors[k]));
  return i === -1 ? 0 : i;
}

/* turns the form values into a readable WhatsApp message */
export function buildWhatsappMessage({
  name,
  phone,
  email,
  service,
  message,
}: ContactFormValues) {
  const lines = [
    `Hi SOZOQ,
I'm ${name.trim()} and I'm interested in ${service}.`,
  ];
  if (message.trim()) {
    lines.push(`About my project: ${message.trim()}`);
  }
  lines.push(
    email.trim()
      ? `You can reach me on ${phone.trim()} or at ${email.trim()}. Looking forward to hearing from you!`
      : `You can reach me on ${phone.trim()}. Looking forward to hearing from you!`,
  );
  return lines.join("\n");
}
