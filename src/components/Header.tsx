"use client";

import { BrandLogo } from "@/components/BrandLogo";
import {
  CollectionsMegaColumns,
  MobileCollectionsSheet,
} from "@/components/OccasionsNav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { OfferNavDeal } from "@/components/OfferHeadlines";
import { useOffer } from "@/components/OfferProvider";
import { site, whatsappUrl } from "@/data/site";

function IconContact({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
      />
    </svg>
  );
}

function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconMenu({ open }: { open: boolean }) {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      {open ? (
        <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
        open ? "rotate-180 text-wine" : "text-gold"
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

const iconBtn =
  "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-wine/25 text-wine transition hover:border-wine hover:bg-wine hover:text-cream";

const textLink =
  "font-display text-base font-semibold tracking-wide text-ink transition hover:text-wine md:text-[1.05rem] lg:text-lg";

export function Header() {
  const { offer } = useOffer();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsSheetOpen, setCollectionsSheetOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const pathname = usePathname();

  const clearClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const closeMega = useCallback(() => {
    clearClose();
    setMegaOpen(false);
  }, []);

  const openMega = () => {
    clearClose();
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    clearClose();
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const closeCollectionsSheet = useCallback(() => {
    setCollectionsSheetOpen(false);
  }, []);

  const closeAllMenus = useCallback(() => {
    clearClose();
    setMegaOpen(false);
    setMobileOpen(false);
    setCollectionsSheetOpen(false);
  }, []);

  const openCollectionsSheet = () => {
    setMobileOpen(false);
    closeMega();
    setCollectionsSheetOpen(true);
  };

  useEffect(() => {
    setPortalReady(true);
    return () => clearClose();
  }, []);

  useEffect(() => {
    closeAllMenus();
  }, [pathname, closeAllMenus]);

  useEffect(() => {
    if (!mobileOpen && !collectionsSheetOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [mobileOpen, collectionsSheetOpen]);

  useEffect(() => {
    if (!megaOpen && !mobileOpen && !collectionsSheetOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      closeAllMenus();
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (!megaOpen) return;
      const target = e.target as Node | null;
      if (target && headerRef.current?.contains(target)) return;
      closeMega();
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [megaOpen, mobileOpen, collectionsSheetOpen, closeMega, closeAllMenus]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-wine/15 bg-cream/95 backdrop-blur-md"
      onMouseLeave={scheduleCloseMega}
    >
      {/* Thin single bar — ~56–64px content on mobile */}
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3 sm:h-16 sm:gap-5 sm:px-5 md:h-auto md:gap-5 md:px-8 md:py-2.5">
        <span className="md:hidden">
          <BrandLogo size="sm" priority />
        </span>
        <span className="hidden md:inline-flex">
          <BrandLogo size="md" priority />
        </span>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-7 md:flex lg:gap-10"
          aria-label="Primary"
        >
          <button
            type="button"
            className={`${textLink} inline-flex items-center gap-1.5 ${
              megaOpen ? "text-wine" : ""
            }`}
            aria-expanded={megaOpen}
            aria-haspopup="true"
            aria-controls={panelId}
            onMouseEnter={openMega}
            onFocus={openMega}
            onClick={() => setMegaOpen((v) => !v)}
          >
            Collections
            <Chevron open={megaOpen} />
          </button>
          <Link href="/about" className={textLink} onMouseEnter={closeMega}>
            Our Story
          </Link>
          <Link href="/contact" className={textLink} onMouseEnter={closeMega}>
            Contact
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/contact"
            className={`${iconBtn} hidden sm:inline-flex`}
            title="Contact"
            aria-label="Contact"
          >
            <IconContact className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconBtn} hidden sm:inline-flex`}
            title="Instagram"
            aria-label="Instagram"
          >
            <IconInstagram className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-wine text-cream transition hover:bg-wine-deep"
            title="WhatsApp"
            aria-label="WhatsApp"
          >
            <IconWhatsApp className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
          <button
            type="button"
            className={`${iconBtn} h-11 w-11 touch-manipulation md:hidden`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobileOpen((v) => !v);
              setCollectionsSheetOpen(false);
              closeMega();
            }}
          >
            <IconMenu open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Desktop mega-menu — full width under single bar */}
      <div
        id={panelId}
        role="region"
        aria-label="Collections menu"
        hidden={!megaOpen}
        className="absolute inset-x-0 top-full z-50 border-b border-gold/40 bg-wine shadow-[0_20px_48px_rgba(18,14,12,0.28)] max-md:!hidden"
        onMouseEnter={openMega}
      >
        <CollectionsMegaColumns onNavigate={closeMega} tone="wine" />
      </div>

      {/* Mobile nav drawer — links only; Collections opens dedicated sheet */}
      <div
        id="mobile-nav"
        className={`relative z-10 border-t border-wine/15 bg-cream md:hidden ${
          mobileOpen ? "block" : "hidden"
        }`}
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1"
          aria-label="Mobile"
        >
          <Link
            href={offer.href}
            className="offer-festive-panel my-1 flex min-h-14 touch-manipulation items-center rounded-sm border border-gold/45 px-4 py-3.5"
            onClick={closeAllMenus}
          >
            <OfferNavDeal
              eyebrow={offer.eyebrow}
              title={offer.title}
              highlight={offer.highlight}
              layout="stack"
            />
          </Link>
          <button
            type="button"
            className="font-display flex min-h-14 w-full cursor-pointer touch-manipulation items-center justify-between border-b border-wine/10 py-4 text-left text-lg font-semibold tracking-wide text-ink"
            onClick={openCollectionsSheet}
          >
            Collections
            <span className="text-base font-medium text-wine">Open →</span>
          </button>
          <Link
            href="/about"
            className="font-display flex min-h-14 touch-manipulation items-center border-b border-wine/10 py-4 text-lg font-semibold tracking-wide text-ink"
            onClick={closeAllMenus}
          >
            Our Story
          </Link>
          <Link
            href="/contact"
            className="font-display flex min-h-14 touch-manipulation items-center py-4 text-lg font-semibold tracking-wide text-ink"
            onClick={closeAllMenus}
          >
            Contact
          </Link>
        </nav>
      </div>

      {portalReady && mobileOpen
        ? createPortal(
            <button
              type="button"
              className="fixed inset-0 z-40 cursor-pointer bg-ink/45 md:hidden"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />,
            document.body,
          )
        : null}

      <MobileCollectionsSheet
        open={collectionsSheetOpen}
        onClose={closeCollectionsSheet}
      />
    </header>
  );
}
