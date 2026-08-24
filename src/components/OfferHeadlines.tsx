type DealSize = "card" | "page";
type NavLayout = "stack" | "inline";

function GoldBurst({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={className}
      fill="none"
    >
      <circle cx="32" cy="32" r="4.2" fill="#C9A227" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        const x1 = 32 + Math.cos(a) * 9;
        const y1 = 32 + Math.sin(a) * 9;
        const x2 = 32 + Math.cos(a) * 28;
        const y2 = 32 + Math.sin(a) * 28;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#C9A227"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export function OfferFlourish({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center text-gold-bright ${
        compact ? "gap-1.5" : "gap-2"
      }`}
    >
      <span className={`offer-sparkle ${compact ? "text-sm" : "text-base"}`}>
        ✦
      </span>
      <span
        className={`h-px bg-gradient-to-r from-transparent via-gold-bright to-transparent ${
          compact ? "w-6" : "w-8 sm:w-12"
        }`}
      />
      <span className={compact ? "text-base" : "text-lg"}>🪔</span>
      <span
        className={`h-px bg-gradient-to-r from-transparent via-gold-bright to-transparent ${
          compact ? "w-6" : "w-8 sm:w-12"
        }`}
      />
      <span className={`offer-sparkle ${compact ? "text-sm" : "text-base"}`}>
        ✦
      </span>
    </div>
  );
}

export function OfferDealHeadlines({
  eyebrow,
  title,
  highlight,
  headingId,
  headingLevel = "h2",
  size = "card",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  headingId?: string;
  headingLevel?: "h1" | "h2";
  size?: DealSize;
}) {
  const Heading = headingLevel;
  const page = size === "page";

  return (
    <div className="relative">
      <GoldBurst
        className={`pointer-events-none absolute opacity-70 ${
          page
            ? "-top-3 left-0 h-12 w-12 sm:-top-4 sm:h-16 sm:w-16"
            : "-top-1 left-0 h-8 w-8"
        }`}
      />
      <GoldBurst
        className={`pointer-events-none absolute opacity-70 ${
          page
            ? "-top-3 right-0 h-12 w-12 sm:-top-4 sm:h-16 sm:w-16"
            : "-top-1 right-0 h-8 w-8"
        }`}
      />

      <OfferFlourish compact={!page} />

      <Heading
        id={headingId}
        className={`relative text-center ${page ? "mt-3" : "mt-2"}`}
      >
        <span
          className={`offer-festive-kicker block max-w-full text-gold-bright ${
            page
              ? "text-[clamp(1.65rem,5.4vw,2.7rem)]"
              : "text-[clamp(1.35rem,6.6vw,1.7rem)]"
          }`}
        >
          <span aria-hidden>🪔 </span>
          {eyebrow}
          <span aria-hidden> ✨</span>
        </span>
        <span
          className={`offer-hook mt-1.5 block max-w-full text-cream ${
            page
              ? "text-[clamp(2rem,6.2vw,3.15rem)]"
              : "text-[clamp(1.5rem,7vw,1.85rem)]"
          }`}
        >
          {title}
        </span>
        <span
          className={`offer-hook-poster mt-1 block max-w-full text-gold-bright ${
            page
              ? "text-[clamp(3.35rem,14vw,6.15rem)]"
              : "text-[clamp(2.25rem,11.5vw,2.85rem)]"
          }`}
        >
          {highlight}
          {page ? <span aria-hidden> 🎁</span> : null}
        </span>
      </Heading>

      <div className={page ? "mt-3" : "mt-2"}>
        <OfferFlourish compact={!page} />
      </div>
    </div>
  );
}

export function OfferNavDeal({
  eyebrow,
  title,
  highlight,
  layout = "stack",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  layout?: NavLayout;
}) {
  const deal = `${title} ${highlight}`.trim();

  if (layout === "inline") {
    return (
      <span className="flex min-w-0 flex-1 items-center justify-between gap-4">
        <span className="offer-festive-kicker min-w-0 text-[clamp(1.6rem,2.6vw,2.1rem)] text-gold-bright">
          <span aria-hidden>🪔 </span>
          {eyebrow}
        </span>
        <span className="offer-hook-poster min-w-0 text-right text-[clamp(2.15rem,3.6vw,3rem)] text-gold-bright">
          ✨ {deal}
        </span>
      </span>
    );
  }

  return (
    <span className="flex min-w-0 flex-col items-start gap-1">
      <span className="offer-festive-kicker max-w-full text-[clamp(1.4rem,5.8vw,1.7rem)] text-gold-bright">
        <span aria-hidden>🪔 </span>
        {eyebrow}
        <span aria-hidden> ✨</span>
      </span>
      <span className="offer-hook-poster max-w-full text-[clamp(1.85rem,8vw,2.35rem)] text-gold-bright">
        {deal}
      </span>
    </span>
  );
}
