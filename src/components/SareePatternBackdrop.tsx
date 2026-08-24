/** Fixed site-wide saree motif: buta + diamond lattice + border stripes */
export function SareePatternBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-cream" />

      {/* Warp / weft grid — quieter so body copy stays legible */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent 0,
              transparent 17px,
              color-mix(in srgb, var(--wine) 10%, transparent) 17px,
              color-mix(in srgb, var(--wine) 10%, transparent) 18px
            ),
            repeating-linear-gradient(
              0deg,
              transparent 0,
              transparent 21px,
              color-mix(in srgb, var(--gold) 14%, transparent) 21px,
              color-mix(in srgb, var(--gold) 14%, transparent) 22px
            )
          `,
        }}
      />

      {/* Diamond buta lattice */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="saree-diamond"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M36 4 L68 36 L36 68 L4 36 Z"
              fill="none"
              stroke="#6B0A10"
              strokeWidth="1"
            />
            <path
              d="M36 16 L56 36 L36 56 L16 36 Z"
              fill="none"
              stroke="#B8924A"
              strokeWidth="0.8"
            />
            <circle cx="36" cy="36" r="2" fill="#B8924A" opacity="0.55" />
          </pattern>
          <pattern
            id="saree-buta"
            width="120"
            height="140"
            patternUnits="userSpaceOnUse"
          >
            <g fill="none" stroke="#6B0A10" strokeWidth="0.9" opacity="0.7">
              <path d="M60 28 C52 40 48 52 60 72 C72 52 68 40 60 28 Z" />
              <path d="M60 44 C56 52 54 60 60 72 C66 60 64 52 60 44 Z" />
              <path d="M48 58 Q60 50 72 58" stroke="#B8924A" />
              <path d="M60 72 L60 92" stroke="#B8924A" strokeWidth="1.1" />
              <path d="M52 88 Q60 96 68 88" stroke="#B8924A" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#saree-diamond)" />
        <rect width="100%" height="100%" fill="url(#saree-buta)" />
      </svg>

      {/* Soft temple-border rails left/right */}
      <div
        className="absolute inset-y-0 left-0 w-10 opacity-25 md:w-14"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              180deg,
              color-mix(in srgb, var(--gold) 40%, transparent) 0 3px,
              transparent 3px 10px,
              color-mix(in srgb, var(--wine) 22%, transparent) 10px 11px,
              transparent 11px 18px
            )
          `,
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-10 opacity-25 md:w-14"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              180deg,
              color-mix(in srgb, var(--gold) 40%, transparent) 0 3px,
              transparent 3px 10px,
              color-mix(in srgb, var(--wine) 22%, transparent) 10px 11px,
              transparent 11px 18px
            )
          `,
        }}
      />

      {/* Stronger cream wash so ink / wine text stays clear */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream/78 via-cream/62 to-cream/80" />
    </div>
  );
}
