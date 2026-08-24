type Tone = "onWine" | "onCream";
type Size = "hero" | "compact";

type Props = {
  className?: string;
  tone?: Tone;
  size?: Size;
  /** Show VASTRAKALA second line (default true). Same optical size as LOHITA. */
  showSecondary?: boolean;
  as?: "h1" | "p" | "span";
};

/** Tiny korvai diamond — join motif between the two equal display lines. */
function KorvaiDiamond({
  fill,
  className = "",
}: {
  fill: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M6 1 L11 6 L6 11 L1 6 Z" />
    </svg>
  );
}

/**
 * Equal-size LOHITA + VASTRAKALA lockup. Static type — no write-on or swirl.
 */
export function LohitaWordmark({
  className = "",
  tone = "onWine",
  size = "hero",
  showSecondary = true,
  as: Tag = "h1",
}: Props) {
  const accent = tone === "onWine" ? "#C5A46E" : "#B8924A";
  const lineTone =
    tone === "onWine" ? "text-cream" : "text-[color:#7B0D13]";

  const lineSize =
    size === "hero"
      ? "text-[clamp(1.4rem,4.6vw,2.65rem)]"
      : "text-[clamp(0.95rem,2.8vw,1.35rem)]";
  const tracking =
    size === "hero"
      ? "tracking-[0.16em] sm:tracking-[0.22em] md:tracking-[0.28em]"
      : "tracking-[0.18em] sm:tracking-[0.22em]";
  const stackGap = size === "hero" ? "gap-y-1.5 sm:gap-y-2" : "gap-y-1";
  const diamondSize = size === "hero" ? "h-2 w-2 sm:h-2.5 sm:w-2.5" : "h-1.5 w-1.5";

  return (
    <Tag
      className={`font-display min-w-0 font-semibold leading-none ${className}`}
      aria-label="Lohita VastraKala"
    >
      <span
        className={`inline-flex min-w-0 max-w-full flex-col items-stretch ${stackGap} ${lineTone} ${lineSize}`}
      >
        <span
          className={`wm-line wm-lohita relative block whitespace-nowrap ${tracking}`}
          aria-hidden
        >
          LOHITA
        </span>

        {showSecondary && (
          <>
            <span className="wm-korvai flex justify-center py-0.5" aria-hidden>
              <KorvaiDiamond fill={accent} className={diamondSize} />
            </span>
            <span
              className={`wm-line wm-vastra relative block whitespace-nowrap ${tracking}`}
              aria-hidden
            >
              VASTRAKALA
            </span>
          </>
        )}
      </span>
    </Tag>
  );
}
