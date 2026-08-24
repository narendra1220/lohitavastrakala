import Link from "next/link";
import { site } from "@/data/site";

export function StorySection() {
  return (
    <section className="relative overflow-hidden bg-wine px-5 py-14 text-cream md:px-8 md:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, transparent 0 13px, rgba(197,164,110,.28) 13px 14px),
            url("data:image/svg+xml,%3Csvg width='64' height='64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 4 L60 32 L32 60 L4 32 Z' fill='none' stroke='%23C5A46E' stroke-width='1' opacity='0.4'/%3E%3C/svg%3E")
          `,
          backgroundSize: "auto, 64px 64px",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-2xl py-1 text-center md:text-left">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-gold-bright md:text-base">
          Our Story
        </p>
        <p className="mt-4 text-lg leading-relaxed text-cream/95 md:text-xl">
          At <strong>{site.name}</strong>, a saree is more than an outfit —
          grace, tradition and individuality in one drape.
        </p>
        <p className="mt-3 text-lg leading-relaxed text-cream/90 md:text-xl">
          Founded by <strong>{site.founder}</strong> young entrepreneur. The full
          story lives on Our Story.
        </p>
        <p className="mt-6">
          <Link
            href="/about"
            className="font-display text-base font-semibold text-gold-bright underline decoration-gold/50 underline-offset-4 transition hover:text-cream hover:decoration-gold md:text-lg"
          >
            About the house →
          </Link>
        </p>
      </div>
    </section>
  );
}
