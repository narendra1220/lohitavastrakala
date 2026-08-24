"use client";

import Link from "next/link";
import { useState } from "react";
import { heroCollections } from "@/data/products";
import { whatsappUrl } from "@/data/site";

const DEFAULT_FEATURED_ID =
  heroCollections.find((c) => c.featured)?.id ?? heroCollections[0]?.id ?? "";

function isLightAccent(hex: string) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 140;
}

function weaveHref(title: string, weaves: string[]) {
  const label = weaves[0] ?? title;
  return whatsappUrl(
    `Namaste! I’d like to know more about your ${label} weaves.`,
  );
}

function WeaveFace({
  c,
  isActive,
  isSignature,
  layout,
}: {
  c: (typeof heroCollections)[number];
  isActive: boolean;
  isSignature: boolean;
  layout: "banner" | "bolt";
}) {
  const isBanner = layout === "banner";
  const href = weaveHref(c.title, c.weaves);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex cursor-pointer flex-col overflow-hidden transition duration-300 ${
        isBanner
          ? "min-h-[11.5rem] w-full"
          : `h-full min-w-0 ${
              isActive
                ? "z-10 shadow-[0_0_0_2px_rgba(201,162,39,0.85)]"
                : "z-0"
            }`
      }`}
      style={{ background: c.accent }}
      aria-current={isActive ? "true" : undefined}
    >
      <div
        className="absolute inset-0 opacity-40 mix-blend-soft-light"
        style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, transparent 0 10px, rgba(250,235,221,0.25) 10px 11px),
            repeating-linear-gradient(0deg, transparent 0 14px, rgba(18,14,12,0.18) 14px 15px)
          `,
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='56' height='56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 4 L52 28 L28 52 L4 28 Z' fill='none' stroke='%23FAEBDD' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: "56px 56px",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-gold-bright/70 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-y-0 right-0 w-1.5 bg-gradient-to-l from-ink/35 to-transparent"
        aria-hidden
      />

      <div
        className={`absolute inset-0 flex min-w-0 flex-col justify-end overflow-hidden bg-gradient-to-t from-ink/85 via-ink/35 to-transparent ${
          isBanner ? "p-5" : "p-3 sm:p-3.5 md:p-5"
        }`}
      >
        {(isSignature && (isBanner || isActive)) && (
          <span className="font-display mb-1.5 shrink-0 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-bright md:mb-2 md:text-xs">
            Signature weave
          </span>
        )}
        <h3
          className={`font-display min-w-0 break-words leading-snug text-cream ${
            isBanner
              ? "text-2xl"
              : isActive
                ? "line-clamp-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl"
                : "line-clamp-3 text-sm sm:text-base md:text-lg"
          }`}
        >
          {c.title}
        </h3>
        <p
          className={`mt-1.5 min-w-0 leading-snug text-cream/90 ${
            isBanner
              ? "line-clamp-2 text-sm"
              : `transition-[max-height,opacity] duration-300 md:mt-2 ${
                  isActive
                    ? "line-clamp-3 max-h-24 opacity-100 text-xs sm:text-sm md:max-h-28 md:text-base"
                    : "line-clamp-none max-h-0 overflow-hidden opacity-0 text-xs"
                }`
          }`}
        >
          {c.blurb}
        </p>
        {(isBanner || isActive) && (
          <p
            className={`font-display mt-2 min-w-0 text-sm uppercase tracking-[0.12em] ${
              isLightAccent(c.accent) ? "text-ink" : "text-cream"
            }`}
          >
            {c.weaves.join(" · ")}
          </p>
        )}
        <span
          className={`font-display mt-2.5 block min-w-0 text-cream underline-offset-4 ${
            isBanner
              ? "text-sm group-hover:underline"
              : `whitespace-nowrap transition-[max-height,opacity,margin] duration-300 md:mt-3 ${
                  isActive
                    ? "max-h-8 text-sm opacity-100 group-hover:underline md:text-base"
                    : "max-h-0 overflow-hidden text-xs opacity-0"
                }`
          }`}
        >
          Ask about this weave →
        </span>
      </div>
    </a>
  );
}

export function CollectionsStrip() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? DEFAULT_FEATURED_ID;

  return (
    <section
      id="collections"
      className="relative isolate z-20 overflow-x-hidden border-y border-wine/15 py-14 sm:py-20 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <p className="font-display text-base font-semibold uppercase tracking-[0.34em] text-wine md:text-lg">
          Signature weaves
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[1.08] text-wine">
          The Art of Indian Weaving
        </h2>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink sm:mt-5 sm:text-2xl md:text-[1.65rem]">
          From temple-border silks and graceful cottons to distinctive ikats and
          rich brocades — a carefully curated collection rooted in India’s
          timeless weaving heritage.
        </p>
        <p className="mt-4">
          <Link
            href="/about"
            className="font-display text-base font-semibold text-wine underline-offset-4 hover:underline md:text-lg"
          >
            Read our story →
          </Link>
        </p>
      </div>

      <ul className="mt-10 flex flex-col gap-3 px-4 sm:px-5 md:hidden">
        {heroCollections.map((c) => (
          <li key={c.id} className="w-full overflow-hidden">
            <WeaveFace
              c={c}
              isActive={c.id === DEFAULT_FEATURED_ID}
              isSignature={Boolean(c.featured)}
              layout="banner"
            />
          </li>
        ))}
      </ul>

      <ul
        className="mt-10 hidden h-[32rem] w-full gap-0 overflow-hidden md:mt-14 md:flex"
        onMouseLeave={() => setHoveredId(null)}
      >
        {heroCollections.map((c) => {
          const isActive = c.id === activeId;
          const isSignature = Boolean(c.featured);

          return (
            <li
              key={c.id}
              className={`min-w-0 shrink-0 overflow-hidden transition-[flex-grow,flex-basis] duration-300 ease-out basis-0 ${
                isActive ? "grow-[3.4] shrink" : "grow shrink-[1.4]"
              }`}
              onMouseEnter={() => setHoveredId(c.id)}
              onFocusCapture={() => setHoveredId(c.id)}
            >
              <WeaveFace
                c={c}
                isActive={isActive}
                isSignature={isSignature}
                layout="bolt"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
