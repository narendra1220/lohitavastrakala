"use client";

import Image from "next/image";
import { OfferDealHeadlines } from "@/components/OfferHeadlines";
import { useOffer } from "@/components/OfferProvider";
import { whatsappUrl } from "@/data/site";

export default function OfferPage() {
  const { offer } = useOffer();

  return (
    <div className="relative min-h-screen bg-cream pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-40 md:pb-28">
      <article className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <div className="overflow-hidden rounded-sm border border-gold/50 bg-wine-deep shadow-[0_20px_48px_rgba(18,14,12,0.22)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-wine sm:aspect-[16/9]">
            <Image
              src={offer.image}
              alt={offer.imageAlt}
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-[50%_35%]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/20 to-wine-deep/25"
              aria-hidden
            />
          </div>
          <div className="offer-festive-panel border-t border-gold/35 px-5 py-10 text-center sm:px-10 sm:py-12">
            <OfferDealHeadlines
              eyebrow={offer.eyebrow}
              title={offer.title}
              highlight={offer.highlight}
              headingLevel="h1"
              size="page"
            />
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-cream/90">
              {offer.body}
            </p>
            <a
              href={whatsappUrl(offer.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-8 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-sm bg-cream px-6 py-3.5 text-lg font-semibold tracking-wide text-wine transition hover:bg-cream-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright sm:w-auto sm:min-w-[16rem]"
            >
              {offer.ctaLabel}
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
