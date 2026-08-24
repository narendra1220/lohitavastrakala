"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ALL_WEAVES, products, type Weave } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import {
  getOccasionById,
  occasionWeaves,
} from "@/data/occasions";

export function ShopGrid() {
  const params = useSearchParams();
  const initialWeave = params.get("weave") as Weave | null;
  const occasionId = params.get("occasion");
  const occasion = occasionId ? getOccasionById(occasionId) : undefined;
  const occasionWeaveSet = useMemo(() => {
    if (!occasion) return null;
    return new Set(occasionWeaves(occasion));
  }, [occasion]);

  const [active, setActive] = useState<Weave | "All">(() => {
    if (initialWeave && ALL_WEAVES.includes(initialWeave)) return initialWeave;
    return "All";
  });

  const filtered = useMemo(() => {
    let list = products;
    if (occasionWeaveSet && occasionWeaveSet.size > 0) {
      list = list.filter((p) => occasionWeaveSet.has(p.weave));
    }
    if (active !== "All") {
      list = list.filter((p) => p.weave === active);
    }
    return list;
  }, [active, occasionWeaveSet]);

  const chipClass = (w: Weave | "All", selected: boolean) => {
    const featured = w === "Kanchipuram";
    if (selected) {
      return featured
        ? "bg-wine text-cream ring-2 ring-gold ring-offset-2 ring-offset-cream"
        : "bg-wine text-cream";
    }
    if (featured) {
      return "border-2 border-gold bg-gold/15 text-wine shadow-sm hover:bg-gold/25";
    }
    return "border border-wine/20 bg-white text-ink hover:border-wine";
  };

  const weaveChips = useMemo(() => {
    if (!occasionWeaveSet || occasionWeaveSet.size === 0) return ALL_WEAVES;
    return ALL_WEAVES.filter((w) => occasionWeaveSet.has(w));
  }, [occasionWeaveSet]);

  return (
    <div>
      {occasion && (
        <p className="mb-4 rounded-sm border border-wine/15 bg-white/50 px-4 py-3 text-base text-ink">
          Showing{" "}
          <span className="font-display font-semibold text-wine">
            {occasion.shortLabel}
          </span>
          {" — "}
          {occasion.when}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("All")}
          className={`font-display cursor-pointer rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition ${chipClass(
            "All",
            active === "All",
          )}`}
        >
          All
        </button>
        {weaveChips.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setActive(w)}
            className={`font-display cursor-pointer rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition ${chipClass(
              w,
              active === w,
            )}`}
          >
            {w === "Kanchipuram" ? "★ Kanchipuram" : w}
          </button>
        ))}
      </div>

      <p className="mt-6 text-base text-ink md:text-lg">
        Showing {filtered.length} {filtered.length === 1 ? "saree" : "sarees"}
        {active !== "All" ? ` in ${active}` : ""}
        {occasion && active === "All" ? ` for ${occasion.shortLabel}` : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-sm border border-dashed border-wine/25 bg-white/60 p-8 text-center text-ink">
          More pieces for this selection are arriving on the loom. Browse
          WhatsApp for fresh arrivals.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
