import "server-only";

/** True everywhere except production, where prices always follow the clock. */
export function isPricingOverrideAllowed(): boolean {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV !== "production";
  return process.env.NODE_ENV !== "production";
}

/**
 * The time used to pick prices. Outside production, `?pricing_now=<ISO time>`
 * overrides it so both price changeovers can be checked on a preview
 * deployment before they happen for real. Production always uses the clock.
 */
export function getPricingNow(override?: string | null): Date {
  if (override && isPricingOverrideAllowed()) {
    const parsed = new Date(override);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}
