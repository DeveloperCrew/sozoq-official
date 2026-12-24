/* asks Google whether this token is real, was issued for OUR site, and which
   verified email it belongs to. Returns null if anything is wrong. */
export async function verifyGoogleEmail(accessToken: string) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId || !accessToken) return null;
  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return null;
    const j = await res.json();
    if (j.aud !== clientId) return null;
    if (String(j.email_verified) !== "true") return null;
    return typeof j.email === "string" ? j.email.toLowerCase() : null;
  } catch {
    return null;
  }
}
