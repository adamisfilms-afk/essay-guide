/**
 * Single source of truth for what things cost and when.
 *
 * Course tiers change price automatically by time window. Each (tier, window)
 * pair has its own Stripe Price, found by lookup key (e.g. `course__launch`),
 * so the same code works against a Stripe sandbox and the live account
 * without storing price IDs anywhere. The checkout route checks that the
 * Stripe price amount matches the amount here before charging.
 *
 * Window ends are exclusive instants in UTC.
 */

export const TIER_SLUGS = ["course", "course-feedback", "complete"] as const;
export type TierSlug = (typeof TIER_SLUGS)[number];

export const ADDON_SLUGS = [
  "feedback-single",
  "feedback-3pack",
  "feedback-5pack",
  "mock-exam",
] as const;
export type AddonSlug = (typeof ADDON_SLUGS)[number];

export type ProductSlug = TierSlug | AddonSlug;

export type PriceWindowKey = "launch" | "early" | "full";

type PriceWindow = {
  key: PriceWindowKey;
  /** First instant this window no longer applies. null = open-ended. */
  endsAt: Date | null;
  prices: Record<TierSlug, number>; // AUD cents
};

export const PRICE_WINDOWS: readonly PriceWindow[] = [
  {
    key: "launch",
    endsAt: new Date("2027-01-03T12:59:00Z"), // Sun 3 Jan 2027, 11:59pm AEDT
    prices: { course: 6900, "course-feedback": 8900, complete: 17900 },
  },
  {
    key: "early",
    endsAt: new Date("2027-01-25T10:00:00Z"), // Mon 25 Jan 2027, 9:00pm AEDT
    prices: { course: 7900, "course-feedback": 10900, complete: 20900 },
  },
  {
    key: "full",
    endsAt: null,
    prices: { course: 9900, "course-feedback": 12900, complete: 24900 },
  },
];

const FULL_WINDOW = PRICE_WINDOWS[PRICE_WINDOWS.length - 1];

export const ADDON_PRICES: Record<AddonSlug, number> = {
  "feedback-single": 4000,
  "feedback-3pack": 11000,
  "feedback-5pack": 17500,
  "mock-exam": 12000,
};

export const LIVE_WORKSHOP = {
  // Sun 14 Feb 2027, 7:30pm AEDT
  startsAt: new Date("2027-02-14T08:30:00Z"),
  label: "Sun 14 Feb 2027, 7:30pm AEDT",
};

export function isTierSlug(slug: string): slug is TierSlug {
  return (TIER_SLUGS as readonly string[]).includes(slug);
}

export function isAddonSlug(slug: string): slug is AddonSlug {
  return (ADDON_SLUGS as readonly string[]).includes(slug);
}

export function isProductSlug(slug: string): slug is ProductSlug {
  return isTierSlug(slug) || isAddonSlug(slug);
}

export function getPriceWindow(now: Date): PriceWindow {
  for (const window of PRICE_WINDOWS) {
    if (window.endsAt === null || now.getTime() < window.endsAt.getTime()) {
      return window;
    }
  }
  return FULL_WINDOW;
}

export type CurrentPrice = {
  slug: ProductSlug;
  amount: number; // AUD cents, what the customer pays now
  fullAmount: number; // AUD cents, the non-sale price
  onSale: boolean;
  /** When this price stops applying (sale deadline), or null. */
  endsAt: Date | null;
  lookupKey: string;
};

export function lookupKeyFor(slug: ProductSlug, windowKey: PriceWindowKey): string {
  return isTierSlug(slug) ? `${slug}__${windowKey}` : `${slug}__standard`;
}

export function getCurrentPrice(slug: ProductSlug, now: Date): CurrentPrice {
  if (isTierSlug(slug)) {
    const window = getPriceWindow(now);
    const amount = window.prices[slug];
    const fullAmount = FULL_WINDOW.prices[slug];
    return {
      slug,
      amount,
      fullAmount,
      onSale: amount < fullAmount,
      endsAt: window.endsAt,
      lookupKey: lookupKeyFor(slug, window.key),
    };
  }
  const amount = ADDON_PRICES[slug];
  return {
    slug,
    amount,
    fullAmount: amount,
    onSale: false,
    endsAt: null,
    lookupKey: lookupKeyFor(slug, "full"),
  };
}

/** Every lookup key the site can charge, with its expected amount. */
export function allLookupKeys(): { lookupKey: string; slug: ProductSlug; amount: number }[] {
  const tiers = PRICE_WINDOWS.flatMap((w) =>
    TIER_SLUGS.map((slug) => ({ lookupKey: lookupKeyFor(slug, w.key), slug, amount: w.prices[slug] }))
  );
  const addons = ADDON_SLUGS.map((slug) => ({
    lookupKey: lookupKeyFor(slug, "full"),
    slug,
    amount: ADDON_PRICES[slug],
  }));
  return [...tiers, ...addons];
}

export function formatAud(cents: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

/** e.g. "Sun 3 Jan, 11:59pm AEDT" */
export function formatDeadline(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const tz = get("timeZoneName").replace("GMT+11", "AEDT").replace("GMT+10", "AEST");
  return `${get("weekday")} ${get("day")} ${get("month")}, ${get("hour")}:${get("minute")}${get("dayPeriod").toLowerCase()} ${tz}`;
}
