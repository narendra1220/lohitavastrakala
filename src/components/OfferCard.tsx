"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { X } from "lucide-react";
import { OfferDealHeadlines } from "@/components/OfferHeadlines";
import { useOffer } from "@/components/OfferProvider";
import { whatsappUrl } from "@/data/site";

export function OfferCard() {
  const { offer, ready } = useOffer();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const storageKey = `lv-offer:${offer.id}`;

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      /* private mode / blocked storage */
    }
    setOpen(false);
  }, [storageKey]);

  useEffect(() => {
    if (!ready || !offer.enabled) return;
    try {
      if (sessionStorage.getItem(storageKey) === "1") return;
    } catch {
      /* show anyway */
    }
    const t = window.setTimeout(() => setOpen(true), offer.delayMs);
    return () => window.clearTimeout(t);
  }, [ready, offer.enabled, offer.delayMs, storageKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className="offer-card-enter fixed z-40 w-[min(20.5rem,calc(100vw-5.75rem))] overflow-hidden rounded-sm border border-gold/55 bg-wine-deep shadow-[0_16px_40px_rgba(18,14,12,0.38)] bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-4 md:left-8 md:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))]"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss offer"
        className="absolute top-1.5 right-1.5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center text-cream transition hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-wine-deep/80 ring-1 ring-gold/45">
          <X className="h-4 w-4" strokeWidth={2.25} aria-hidden />
        </span>
      </button>

      <div className="relative h-28 w-full overflow-hidden bg-wine sm:h-32">
        <Image
          src={offer.image}
          alt={offer.imageAlt}
          fill
          unoptimized
          sizes="304px"
          className="object-cover object-[50%_35%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/70 via-transparent to-wine-deep/15"
          aria-hidden
        />
      </div>

      <div className="offer-festive-panel border-t border-gold/35 px-4 pt-3 pb-4">
        <OfferDealHeadlines
          eyebrow={offer.eyebrow}
          title={offer.title}
          highlight={offer.highlight}
          headingId={titleId}
          headingLevel="h2"
          size="card"
        />
        <p className="mt-2 text-base leading-relaxed text-cream/90 sm:text-lg">
          {offer.body}
        </p>
        <a
          href={whatsappUrl(offer.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display mt-3 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-sm bg-cream px-4 py-2.5 text-base font-semibold tracking-wide text-wine transition hover:bg-cream-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
        >
          {offer.ctaLabel}
        </a>
      </div>
    </aside>
  );
}
