"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LohitaWordmark } from "@/components/LohitaWordmark";
import { site, whatsappUrl } from "@/data/site";

/**
 * Brand-first hero: full-bleed wine silk owns the plane.
 * Left: copy + CTA ladder. Right (desktop): ceremonial crest on the gold half.
 * Mobile: crest stacks above calligraphy — no absolute overlap with type.
 */
export function Hero() {
  const clothRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cloth = clothRef.current;
    const section = sectionRef.current;
    if (!cloth || !section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrowMq = window.matchMedia("(max-width: 767px)");

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (reduce) return;

        const narrow = narrowMq.matches;
        const rect = section.getBoundingClientRect();
        const viewH = window.innerHeight || 1;
        const progress = Math.min(
          1,
          Math.max(0, (viewH - rect.top) / (viewH + rect.height)),
        );
        const fold = progress;
        const localY = Math.max(0, -rect.top);

        if (!narrow) {
          cloth.style.setProperty("--cloth-y", `${localY * 0.12}px`);
          cloth.style.setProperty("--cloth-x", `${Math.sin(localY / 80) * 6}px`);
          cloth.style.setProperty("--cloth-rot", `${-0.6 + fold * 1.4}deg`);
          cloth.style.setProperty("--shine", `${30 + fold * 28}%`);
          cloth.style.setProperty("--hem", `${4 + fold * 14}px`);
        } else {
          cloth.style.setProperty("--cloth-y", `${localY * 0.04}px`);
          cloth.style.setProperty("--cloth-x", "0px");
          cloth.style.setProperty("--cloth-rot", `${-0.2 + fold * 0.4}deg`);
          cloth.style.setProperty("--shine", `${34 + fold * 12}%`);
          cloth.style.setProperty("--hem", `${4 + fold * 8}px`);
        }
      });
    };

    if (reduce) {
      cloth.style.setProperty("--cloth-y", "0px");
      cloth.style.setProperty("--cloth-x", "0px");
      cloth.style.setProperty("--cloth-rot", "0deg");
      cloth.style.setProperty("--shine", "34%");
      cloth.style.setProperty("--hem", "4px");
    } else {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-[100svh] flex-col pt-14 sm:pt-16 md:pt-24"
    >
      {/* Full-bleed wine + antique-gold silk — cloth owns the plane */}
      <div
        ref={clothRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute -inset-[8%] origin-center will-change-transform motion-reduce:transform-none md:-inset-[12%]"
          style={{
            transform:
              "translate3d(var(--cloth-x, 0px), var(--cloth-y, 0px), 0) rotate(var(--cloth-rot, -0.6deg))",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(
                  118deg,
                  #2A0408 0%,
                  #4A0A12 14%,
                  #6B0A10 28%,
                  #8B1E2A 40%,
                  #9A4A28 52%,
                  #B8924A 64%,
                  #C9A860 74%,
                  #7C1220 88%,
                  #3D060C 100%
                )`,
              clipPath:
                "polygon(3% 0%, 100% 0%, 100% 100%, 0% 100%, 0% calc(100% - var(--hem, 4px)), 2.5% calc(100% - var(--hem, 4px) + 5px))",
            }}
          />
          {/* Quiet weave grain only */}
          <div
            className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 2 L46 24 L24 46 L2 24 Z' fill='none' stroke='%23E8D5A8' stroke-width='0.9'/%3E%3C/svg%3E")`,
              backgroundSize: "48px 48px",
            }}
          />
          {/* Single sheen pass band */}
          <div
            className="absolute inset-0 opacity-35"
            style={{
              background: `
                linear-gradient(
                  100deg,
                  transparent calc(var(--shine, 34%) - 16%),
                  rgba(240, 224, 184, 0.38) var(--shine, 34%),
                  transparent calc(var(--shine, 34%) + 16%)
                )`,
            }}
          />
        </div>
      </div>

      {/* Dark wine readability band — left desktop / lower-third mobile */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to top, color-mix(in srgb, var(--wine-deep) 92%, transparent) 0%, color-mix(in srgb, var(--wine-deep) 72%, transparent) 48%, transparent 78%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in srgb, var(--wine-deep) 88%, transparent) 0%, color-mix(in srgb, var(--wine-deep) 62%, transparent) 38%, color-mix(in srgb, var(--wine-deep) 18%, transparent) 58%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col justify-start overflow-visible pb-10 pt-5 md:justify-center md:pb-16 md:pt-12">
        <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-5 overflow-visible px-5 sm:gap-6 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:px-8 lg:gap-10">
          <div className="flex min-w-0 max-w-xl flex-col overflow-visible text-left md:max-w-2xl lg:max-w-3xl">
            {/* Mobile crest — in-flow stack above copy (no absolute collision) */}
            <div
              className="mb-5 flex justify-center md:hidden"
              aria-hidden
            >
              <BrandLogo
                href={null}
                size="hero"
                priority
              />
            </div>

            <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-gold-bright sm:text-sm md:text-[0.95rem]">
              Handloom · Pan-India
            </p>

            <LohitaWordmark className="mt-3 sm:mt-4" />

            <p className="font-telugu mt-5 text-[clamp(1.45rem,4.6vw,2.55rem)] leading-snug text-cream/95 sm:mt-6">
              {site.taglineTe}
            </p>
            <p className="font-display mt-2 text-[clamp(1.05rem,2.8vw,1.55rem)] font-medium tracking-wide text-cream/85">
              {site.taglineEn}
            </p>

            <p className="mt-5 max-w-lg text-[clamp(1.05rem,2.4vw,1.35rem)] leading-relaxed text-cream/90 sm:mt-6">
              Handloom sarees for every occasion — from Weddings and Festivals
              to everyday elegance, chosen with care and styled with you.
            </p>

            <div className="mt-8 flex w-full flex-col items-stretch gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={whatsappUrl(
                  "Namaste! I’d like to talk about Lohita VastraKala handlooms.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display inline-flex w-full cursor-pointer items-center justify-center rounded-sm bg-gold px-6 py-4 text-lg font-semibold tracking-wide text-ink transition hover:bg-gold-bright sm:w-auto sm:px-8"
              >
                Message on WhatsApp
              </a>
              <Link
                href="/about"
                className="font-display inline-flex w-full cursor-pointer items-center justify-center rounded-sm border border-cream/60 bg-transparent px-6 py-4 text-lg font-semibold tracking-wide text-cream transition hover:border-cream hover:bg-cream/10 sm:w-auto sm:px-8"
              >
                Our Story
              </Link>
            </div>

            <p className="mt-5 sm:mt-6">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display cursor-pointer text-base font-medium tracking-wide text-cream/85 underline decoration-gold/55 underline-offset-[6px] transition hover:text-cream hover:decoration-gold sm:text-lg"
              >
                Book a Slot
              </a>
            </p>
          </div>

          {/* Desktop crest — fills the gold / right half */}
          <div className="hidden items-center justify-center md:flex md:justify-end lg:pr-0">
            <BrandLogo
              href={null}
              size="hero"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
