/* every value from the browser is untrusted */

/* text only, control characters removed, trimmed and length-limited */
export function clean(v: unknown, max: number, multiline = false) {
  if (typeof v !== "string") return "";
  const controls = multiline
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g // keeps tab + newlines
    : /[\u0000-\u001F\u007F]+/g;
  return v
    .replace(controls, multiline ? "" : " ")
    .trim()
    .slice(0, max);
}

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

/* a cell starting with = + - @ is run as a formula by Sheets / Excel;
   a leading apostrophe forces it to stay plain text */
export const asSheetText = (s: string) =>
  /^[=+\-@\t\r\n]/.test(s) ? `'${s}` : s;
