import { escapeHtml as esc } from "./sanitize";
import type { Enquiry } from "./types";

export const isEmailConfigured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

/* sends the enquiry through Resend (https://resend.com); never throws */
export async function sendEmail({ name, phone, email, service, message }: Enquiry) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Sozoq <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `New enquiry – ${service} – ${name}`,
        html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Mobile:</b> ${esc(phone)}</p><p><b>Email:</b> ${esc(email)}</p><p><b>Service:</b> ${esc(service)}</p><p><b>Project:</b><br>${esc(message).replace(/\n/g, "<br>") || "—"}</p>`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
