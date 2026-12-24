import { NextResponse } from "next/server";
import { CONTACT_PAGE } from "@/data/contact";
import { isEmailConfigured, sendEmail } from "@/lib/contact/email";
import { verifyGoogleEmail } from "@/lib/contact/google";
import { isRateLimited } from "@/lib/contact/rateLimit";
import { readJsonObject } from "@/lib/contact/readJson";
import { clean } from "@/lib/contact/sanitize";
import { saveToSheet } from "@/lib/contact/sheet";
import { PHONE_RE } from "@/lib/validation";

const MAX_BODY_BYTES = 32 * 1024;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

/* POST /api/contact
   Saves the enquiry to a Google Sheet and emails it (see .env.example).
   A lead is only treated as lost if BOTH the sheet and the email fail.
   Without any configuration it only logs the enquiry in development and returns
   an error in production, so a lead is never silently lost. */
export async function POST(request: Request) {
  if (isRateLimited(request)) return fail("Too many requests", 429);

  const body = await readJsonObject(request, MAX_BODY_BYTES);
  if (!body) return fail("Invalid request", 400);

  // email is required: only an email verified by Google is accepted
  const email = await verifyGoogleEmail(clean(body.googleToken, 4000));
  if (!email) return fail("email_unverified", 400);

  const enquiry = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 30),
    email,
    service: clean(body.service, 80),
    message: clean(body.message, 4000, true),
  };
  if (
    !enquiry.name ||
    !PHONE_RE.test(enquiry.phone) ||
    !CONTACT_PAGE.services.includes(enquiry.service)
  ) {
    return fail("Missing or invalid fields", 400);
  }

  const savedToSheet = await saveToSheet(enquiry);

  if (!isEmailConfigured()) {
    if (savedToSheet) return NextResponse.json({ ok: true });
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] (not saved – see .env.example)", enquiry);
      return NextResponse.json({ ok: true });
    }
    return fail("Not configured", 500);
  }

  if (!(await sendEmail(enquiry)) && !savedToSheet) {
    return fail("Could not send", 502);
  }
  return NextResponse.json({ ok: true });
}
