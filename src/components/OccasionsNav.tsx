"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { OfferNavDeal } from "@/components/OfferHeadlines";
import { useOffer } from "@/components/OfferProvider";
import {
  occasionCategories,
  occasionItemHref,
  type OccasionCategory,
} from "@/data/occasions";

/** Shorter column titles for the mega-menu */
export const collectionColumnTitles: Record<string, string> = {
  traditional: "Traditional",
  "designer-party": "Designer & Party",
  festive: "Festive",
  "casual-work": "Casual & Work",
};

export function CollectionsMegaColumns({
  onNavigate,
  tone = "wine",
}: {
  onNavigate?: () => void;
  tone?: "wine" | "cream";
}) {
  const { offer } = useOffer();
  const title =
    tone === "wine"
      ? "font-display border-b border-gold/50 pb-2 text-sm font-bold uppercase tracking-[0.18em] text-gold-bright md:text-[0.9rem]"
      : "font-display border-b border-gold/40 pb-2 text-sm font-bold uppercase tracking-[0.18em] text-wine md:text-[0.9rem]";
  const link =
    tone === "wine"
      ? "block cursor-pointer rounded-sm px-1 py-1.5 font-[family-name:var(--font-body)] text-[0.95rem] font-medium text-cream/90 transition hover:bg-cream/10 hover:font-semibold hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      : "block cursor-pointer rounded-sm px-1 py-1.5 font-[family-name:var(--font-body)] text-[0.95rem] font-medium text-ink transition hover:bg-wine/8 hover:font-semibold hover:text-wine-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine";
  const footer =
    tone === "wine"
      ? "font-display text-sm font-semibold tracking-wide text-gold-bright underline-offset-4 transition hover:text-cream hover:underline"
      : "font-display text-sm font-semibold tracking-wide text-wine underline-offset-4 transition hover:underline";

  const offerLink =
    tone === "wine"
      ? "offer-festive-panel flex cursor-pointer items-center justify-between gap-4 rounded-sm border border-gold/45 px-4 py-4 transition hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      : "offer-festive-panel flex cursor-pointer items-center justify-between gap-4 rounded-sm border border-gold/50 px-4 py-4 transition hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine";

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
        <Link href={offer.href} className={offerLink} onClick={onNavigate}>
          <OfferNavDeal
            eyebrow={offer.eyebrow}
            title={offer.title}
            highlight={offer.highlight}
            layout="inline"
          />
        </Link>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-7 sm:grid-cols-2 md:grid-cols-4 md:gap-6 md:px-8 md:py-8">
        {occasionCategories.map((category) => (
          <div key={category.id}>
            <p className={title}>
              {collectionColumnTitles[category.id] ??
                category.shortLabel ??
                category.label}
            </p>
            <ul className="mt-3 space-y-0.5">
              {category.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={occasionItemHref(item)}
                    className={link}
                    onClick={onNavigate}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className={
          tone === "wine"
            ? "border-t border-gold/30 bg-wine-deep/40 px-5 py-3 md:px-8"
            : "border-t border-wine/15 px-5 py-3 md:px-8"
        }
      >
        <Link href="/shop" className={footer} onClick={onNavigate}>
          View All Collections →
        </Link>
      </div>
    </>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
    >
      <path
        d="M2.5 4.5L6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionSection({
  category,
  open,
  onToggle,
  onNavigate,
}: {
  category: OccasionCategory;
  open: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}) {
  const panelId = useId();
  return (
    <div className="border-b border-wine/15">
      <button
        type="button"
        className="font-display flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-lg font-semibold tracking-wide text-wine"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>
          {collectionColumnTitles[category.id] ??
            category.shortLabel ??
            category.label}
        </span>
        <Chevron open={open} />
      </button>
      <div
        id={panelId}
        role="region"
        hidden={!open}
        className={open ? "block" : "hidden"}
      >
        <ul className="pb-3">
          {category.items.map((item) => (
            <li key={item.label}>
              <Link
                href={occasionItemHref(item)}
                className="flex min-h-12 touch-manipulation items-center px-5 py-3 text-base font-medium leading-snug text-ink active:bg-wine/8"
                onClick={onNavigate}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Full-screen mobile collections sheet with accordion groups */
export function MobileCollectionsSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { offer } = useOffer();
  const titleId = useId();
  const [openId, setOpenId] = useState<string>(
    occasionCategories[0]?.id ?? "",
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-ink/45"
        aria-label="Close collections"
        onClick={onClose}
      />
      <div
        className="absolute inset-x-0 bottom-0 top-[max(0.5rem,env(safe-area-inset-top))] flex max-h-[100dvh] flex-col rounded-t-sm bg-cream shadow-[0_-12px_40px_rgba(18,14,12,0.28)]"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-wine/15 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <h2
            id={titleId}
            className="font-display text-xl font-semibold tracking-wide text-wine"
          >
            Collections
          </h2>
          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-wine/25 text-wine"
            aria-label="Close"
            onClick={onClose}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="border-b border-wine/15 px-5 py-4">
            <Link
              href={offer.href}
              className="offer-festive-panel flex min-h-14 touch-manipulation items-center rounded-sm border border-gold/45 px-4 py-3.5"
              onClick={onClose}
            >
              <OfferNavDeal
                eyebrow={offer.eyebrow}
                title={offer.title}
                highlight={offer.highlight}
                layout="stack"
              />
            </Link>
          </div>
          {occasionCategories.map((category) => (
            <AccordionSection
              key={category.id}
              category={category}
              open={openId === category.id}
              onToggle={() =>
                setOpenId((id) => (id === category.id ? "" : category.id))
              }
              onNavigate={onClose}
            />
          ))}
          <div className="px-5 py-5">
            <Link
              href="/shop"
              className="font-display flex min-h-12 items-center justify-center rounded-sm bg-wine px-4 py-3 text-base font-semibold tracking-wide text-cream"
              onClick={onClose}
            >
              View all collections
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
