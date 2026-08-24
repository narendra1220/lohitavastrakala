"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatInr, products, type Product } from "@/data/products";
import { SareeSwatch } from "@/components/SareeSwatch";
import { whatsappUrl } from "@/data/site";

/** Vintage B&W handloom treatment (desaturated weave footage) */
function LoomVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      video.currentTime = Math.min(2, video.duration || 2);
      return;
    }

    const play = () => {
      void video.play().catch(() => {});
    };
    play();
    video.addEventListener("loadeddata", play);
    return () => video.removeEventListener("loadeddata", play);
  }, [reduceMotion]);

  return (
    <div className="relative mx-auto aspect-video w-full overflow-hidden border border-gold/40 bg-ink md:aspect-[21/9]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover contrast-[1.05] grayscale"
        src="/media/handloom-vintage.mp4"
        poster="/media/handloom-vintage-poster.jpg"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label="Vintage handloom weaving"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[color-mix(in_srgb,var(--gold)_16%,transparent)] mix-blend-multiply"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/25"
        aria-hidden
      />
    </div>
  );
}

function FabricTile({ product }: { product: Product }) {
  const askMsg = `Namaste! Interested in “${product.name}” (${product.weave}, ${formatInr(product.price)}). Please share availability.`;

  return (
    <div className="group relative min-w-0 overflow-hidden rounded-sm border border-wine/20 bg-cream">
      <Link
        href={`/product/${product.slug}`}
        className="block cursor-pointer transition hover:opacity-[0.98]"
      >
        <SareeSwatch product={product} className="aspect-[3/4] w-full" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/55 to-transparent p-2.5 sm:p-3">
          <p className="font-display line-clamp-2 text-sm leading-tight text-cream sm:text-base">
            {product.name}
          </p>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-cream">
            {product.weave}
          </p>
        </div>
      </Link>
      <a
        href={whatsappUrl(askMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className="font-display absolute right-2 top-2 z-10 rounded-sm bg-wine/90 px-2 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-cream opacity-100 transition hover:bg-wine sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
      >
        Ask on WhatsApp
      </a>
    </div>
  );
}

/** Loom proof — film, then house tiles. Stacked, not side-by-side. */
export function LoomZoomCatalog() {
  const catalog = useMemo(() => {
    const featured = products.filter((p) => p.weave === "Kanchipuram");
    const rest = products.filter((p) => p.weave !== "Kanchipuram");
    return [...featured, ...rest].slice(0, 6);
  }, []);

  return (
    <section
      id="loom-proof"
      className="relative isolate z-10 border-t border-wine/10 bg-cream/80 px-5 py-16 sm:py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-telugu text-xl text-wine md:text-2xl">
            అల్లిక నుంచి అలంకరణ
          </p>
          <h2 className="font-display mt-2 text-[clamp(2.15rem,5vw,3.5rem)] leading-[1.08] text-wine">
            Proof at the loom
          </h2>
          <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink md:text-xl">
            Handwork you can see — the authenticity behind every drape.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <LoomVideo />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
            Thread, shuttle, and hand — the work behind every drape.
          </p>
        </div>

        <div className="mt-12 sm:mt-14">
          <p className="font-display text-base font-bold uppercase tracking-[0.28em] text-wine md:text-lg">
            From the house
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
            {catalog.map((p) => (
              <FabricTile key={p.slug} product={p} />
            ))}
          </div>
          <Link
            href="/shop"
            className="font-display mt-8 inline-flex cursor-pointer text-lg font-semibold text-wine underline-offset-4 hover:underline md:text-xl"
          >
            See more weaves →
          </Link>
        </div>
      </div>
    </section>
  );
}
