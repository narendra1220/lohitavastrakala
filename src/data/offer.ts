/**
 * Offer config — defaults ship in the build; live copy is loaded at runtime
 * from NEXT_PUBLIC_OFFER_URL (Cloudflare Worker + KV). Edit KV → no redeploy.
 */

export type OfferConfig = {
  enabled: boolean;
  /** Change this when the deal changes so dismissed popups show again. */
  id: string;
  percentOff: number;
  href: string;
  navLabel: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  highlight: string;
  body: string;
  ctaLabel: string;
  whatsappMessage: string;
  delayMs: number;
};

/** Partial JSON accepted from the remote API / KV. */
export type OfferInput = Partial<OfferConfig> & {
  percentOff?: number;
};

const percentOff = 25;

export const defaultOffer: OfferConfig = {
  enabled: true,
  id: `flat-${percentOff}`,
  percentOff,
  href: "/offer",
  navLabel: "Offer zone",
  image: "/media/handloom-poster.jpg",
  imageAlt: "Hands weaving a colorful handloom on a wooden loom",
  eyebrow: "Festive Offer",
  title: "Flat",
  highlight: `${percentOff}% OFF`,
  body: "Ask on WhatsApp — a person answers.",
  ctaLabel: "Ask on WhatsApp",
  whatsappMessage: `Namaste! I’d like to ask about the flat ${percentOff}% off offer.`,
  delayMs: 900,
};

/** @deprecated Prefer useOffer() — kept for static metadata fallback. */
export const offer = defaultOffer;

export function normalizeOffer(input: OfferInput | null | undefined): OfferConfig {
  const base = { ...defaultOffer, ...input };
  const pct =
    typeof input?.percentOff === "number" && Number.isFinite(input.percentOff)
      ? Math.round(input.percentOff)
      : base.percentOff;

  const highlight =
    input?.highlight?.trim() ||
    (input?.percentOff != null ? `${pct}% OFF` : base.highlight);

  const id =
    input?.id?.trim() ||
    (input?.percentOff != null || input?.highlight
      ? `flat-${pct}-${highlight.replace(/\s+/g, "-").toLowerCase()}`
      : base.id);

  const whatsappMessage =
    input?.whatsappMessage?.trim() ||
    (input?.percentOff != null || input?.highlight
      ? `Namaste! I’d like to ask about the flat ${highlight} offer.`
      : base.whatsappMessage);

  return {
    enabled: input?.enabled ?? base.enabled,
    id,
    percentOff: pct,
    href: input?.href?.trim() || base.href,
    navLabel: input?.navLabel?.trim() || base.navLabel,
    image: input?.image?.trim() || base.image,
    imageAlt: input?.imageAlt?.trim() || base.imageAlt,
    eyebrow: input?.eyebrow?.trim() || base.eyebrow,
    title: input?.title?.trim() || base.title,
    highlight,
    body: input?.body?.trim() || base.body,
    ctaLabel: input?.ctaLabel?.trim() || base.ctaLabel,
    whatsappMessage,
    delayMs:
      typeof input?.delayMs === "number" && input.delayMs >= 0
        ? input.delayMs
        : base.delayMs,
  };
}

export function getOfferUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_OFFER_URL?.trim();
  return url || null;
}
