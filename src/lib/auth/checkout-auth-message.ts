/** Map cryptic/auth failures to a shopper-safe checkout message. */
export function checkoutAuthFailureMessage(raw: unknown): string | null {
  const text =
    raw instanceof Error ? raw.message : typeof raw === "string" ? raw : "";
  if (!text.trim()) return null;
  if (
    /sign in|session|auth|sub claim|unauthorized|jwt|invalid claim/i.test(
      text,
    ) ||
    /omitted in production/i.test(text) ||
    /invalid server actions|forwarded-host|x-forwarded-host|\bdigest\b/i.test(
      text,
    )
  ) {
    return "Your login session expired. Please sign out, sign in again, then retry checkout — or continue as guest.";
  }
  return null;
}
