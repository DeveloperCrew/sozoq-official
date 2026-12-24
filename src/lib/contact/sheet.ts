import { asSheetText } from "./sanitize";
import type { Enquiry } from "./types";

/* saves the enquiry to Google Sheets through a private Apps Script.
   Both values are server-only env vars – never sent to the browser. */
export async function saveToSheet(data: Enquiry) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_SECRET;
  if (!url || !secret) return false;
  const row = Object.fromEntries(
    Object.entries(data).map(([k, v]) => [k, asSheetText(v)]),
  );
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, ...row }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    const json = await res.json().catch(() => null);
    return res.ok && json?.ok === true;
  } catch {
    return false;
  }
}
