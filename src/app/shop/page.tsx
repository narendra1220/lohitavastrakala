import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";
import { WeaveBackground } from "@/components/WeaveBackground";

export const metadata: Metadata = {
  title: "Collection",
  description: "Browse curated handloom sarees by weave — Pattu, Kanchipuram, Banarasi, and more.",
};

export default function ShopPage() {
  return (
    <div className="relative min-h-screen pt-20 pb-16 sm:pt-24 sm:pb-20 md:pt-40">
      <WeaveBackground intensity={0.35} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wine">
          Collection
        </p>
        <h1 className="font-display mt-2 text-5xl text-wine md:text-6xl">
          Find your weave
        </h1>
        <p className="mt-3 max-w-xl text-ink">
          Filter by tradition. Every piece is display-ready — order through
          WhatsApp or Instagram.
        </p>
        <div className="mt-10">
          <Suspense fallback={<p className="text-ink">Loading collection…</p>}>
            <ShopGrid />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
