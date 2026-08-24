import type { ReactNode } from "react";
import type { Metadata } from "next";
import { site, whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
};

function ZariHem() {
  return (
    <div
      className="my-14 flex items-center gap-2.5 md:my-16"
      role="separator"
    >
      <span
        className="h-px flex-1 bg-gradient-to-r from-transparent via-wine/40 to-gold"
        aria-hidden
      />
      <span className="h-[2px] w-10 shrink-0 bg-wine" aria-hidden />
      <span className="h-px w-8 shrink-0 bg-gold" aria-hidden />
      <span
        className="size-[7px] shrink-0 rotate-45 border border-gold bg-wine"
        aria-hidden
      />
      <span className="h-px w-8 shrink-0 bg-gold" aria-hidden />
      <span className="h-[2px] w-10 shrink-0 bg-wine" aria-hidden />
      <span
        className="h-px flex-1 bg-gradient-to-l from-transparent via-wine/40 to-gold"
        aria-hidden
      />
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display mb-8 text-3xl font-bold italic leading-snug text-wine md:mb-10 md:text-4xl">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-cream pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-40 md:pb-28">
      <article className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-wine">
          Our Story
        </p>
        <h1 className="font-display mt-3 text-5xl font-semibold text-wine md:text-6xl">
          <strong>{site.name}</strong>
        </h1>
        <p className="font-telugu mt-4 text-2xl text-ink md:text-3xl">
          {site.taglineTe}
        </p>

        <div className="mt-14 space-y-8 text-xl leading-[1.9] text-ink md:mt-16 md:space-y-10 md:text-2xl">
          <p>
            At{" "}
            <strong className="italic text-wine">{site.name}</strong>, we believe a
            saree is more than an outfit — it is an expression of grace,
            tradition and individuality.
          </p>
          <p>
            Founded by <strong>{site.founder}</strong> young entrepreneur,{" "}
            <strong>{site.name}</strong> was born from a passion
            for the timeless beauty of Indian sarees and the artistry that
            makes every saree unique. Our journey began with a simple idea to
            bring together beautiful, thoughtfully selected sarees that
            celebrate Indian traditions while complementing the style and
            elegance of the modern woman.
          </p>
        </div>

        <ZariHem />

        <section>
          <SectionTitle>Our Love for Sarees</SectionTitle>
          <div className="space-y-8 text-xl leading-[1.9] text-ink md:space-y-10 md:text-2xl">
            <p>
              Every saree has something special about it — the way it is woven,
              colours and motifs, intricate details, and the craftsmanship that
              goes into creating it.
            </p>
            <p>
              At <strong>{site.name}</strong>, we carefully curate sarees that we believe are
              beautiful, distinctive and worthy of becoming a part of
              someone&apos;s special moments. From timeless classics to
              contemporary styles, our collections are chosen with an eye for
              elegance, quality and character.
            </p>
          </div>
        </section>

        <ZariHem />

        <section>
          <SectionTitle>Tradition with a Modern Touch</SectionTitle>
          <div className="space-y-8 text-xl leading-[1.9] text-ink md:space-y-10 md:text-2xl">
            <p>
              Sarees have been an integral part of Indian culture for
              generations. Yet, their beauty continues to evolve with every
              generation. Our aim is to make the timeless elegance of sarees
              accessible to today&apos;s customers through a modern and
              convenient shopping experience, while keeping the essence of
              tradition at the heart of everything we do.
            </p>
            <p>
              Whether it is for a wedding, festival, celebration, special
              occasion or simply to make an ordinary day feel beautiful, we
              want every woman to find a saree that feels uniquely hers.
            </p>
          </div>
        </section>

        <ZariHem />

        <section>
          <SectionTitle>Our Vision</SectionTitle>
          <div className="space-y-8 text-xl leading-[1.9] text-ink md:space-y-10 md:text-2xl">
            <p>
              <strong>{site.name}</strong> is more than a saree brand. It is our endeavour to
              celebrate the beauty of sarees and the craftsmanship behind them.
            </p>
            <p>
              As we grow, our vision is to build a trusted destination for
              thoughtfully curated sarees — bringing together timeless
              elegance, beautiful craftsmanship and contemporary appeal.
            </p>
            <p>
              We hope that every saree you discover at <strong>{site.name}</strong> becomes more
              than something you wear, but something you cherish.
            </p>
          </div>
        </section>

        <footer className="mt-16 border-t border-gold/50 pt-12 text-center md:mt-20 md:pt-14">
          <p className="font-display text-2xl font-semibold italic text-wine md:text-3xl">
            <strong>{site.name}</strong>
          </p>
          <p className="font-display mt-3 text-xl italic text-ink md:text-2xl">
            {site.taglineEn}
          </p>
        </footer>

        <div className="mt-12 text-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer rounded-full bg-wine px-6 py-3.5 text-base font-semibold text-cream transition hover:bg-wine-deep"
          >
            Contact on WhatsApp
          </a>
        </div>
      </article>
    </div>
  );
}
