/* Simple fixed-window limit per visitor, kept in memory.
   It is per server instance: on serverless hosting add the platform's own
   firewall / rate-limit rule as well. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const MAX_KEYS = 5000; // keeps memory bounded

const hits = new Map<string, { count: number; reset: number }>();

export function isRateLimited(request: Request, now = Date.now()) {
  /* set by the hosting proxy (Vercel, Nginx, Cloudflare …) */
  const key =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";

  const entry = hits.get(key);
  if (entry && entry.reset > now) return ++entry.count > MAX_REQUESTS;

  if (hits.size >= MAX_KEYS) {
    hits.delete(hits.keys().next().value!); // drop the oldest
  }
  hits.delete(key);
  hits.set(key, { count: 1, reset: now + WINDOW_MS });
  return false;
}
