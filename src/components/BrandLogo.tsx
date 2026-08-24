import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

type Props = {
  href?: string | null;
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  priority?: boolean;
  /** Extra text beside mark — usually off; full logo already includes names/taglines */
  showWordmark?: boolean;
};

const sizes = {
  sm: { box: "h-10 w-auto", imgW: 80, imgH: 84 },
  md: { box: "h-12 w-auto sm:h-14 md:h-[4.25rem]", imgW: 160, imgH: 168 },
  lg: { box: "h-24 w-auto md:h-28", imgW: 224, imgH: 235 },
  hero: {
    /* Height-driven; width follows cropped crest — no square cream plate */
    box: "h-[min(38vw,9.75rem)] w-auto sm:h-[min(34vw,11rem)] md:h-[min(52vh,28rem)] lg:h-[min(58vh,34rem)] xl:h-[min(62vh,38rem)]",
    imgW: 958,
    imgH: 1006,
  },
} as const;

export function BrandLogo({
  href = "/",
  size = "md",
  className = "",
  priority = false,
  showWordmark = false,
}: Props) {
  const s = sizes[size];
  const inner = (
    <span className={`inline-flex min-w-0 items-center gap-2 bg-transparent sm:gap-3 ${className}`}>
      <span
        className={`relative ${s.box} shrink-0 overflow-visible bg-transparent shadow-none`}
      >
        <Image
          src="/logo-main.png?v=crest-cut"
          alt={`${site.name} — ${site.taglineEn}`}
          width={s.imgW}
          height={s.imgH}
          priority={priority}
          unoptimized
          className="h-full w-auto max-w-none bg-transparent object-contain"
          style={{
            background: "none",
            backgroundColor: "transparent",
            imageRendering: "auto",
            filter: "none",
            borderRadius: 0,
            boxShadow: "none",
          }}
        />
      </span>
      {showWordmark && (
        <span className="hidden min-w-0 sm:block">
          <span className="font-display block text-xl tracking-wide text-wine md:text-2xl">
            {site.name}
          </span>
          <span className="font-display block text-xs tracking-wide text-ink md:text-sm">
            {site.taglineEn}
          </span>
        </span>
      )}
    </span>
  );

  if (href == null || href === "") return inner;
  return (
    <Link href={href} className="group inline-flex min-w-0" aria-label={site.name}>
      {inner}
    </Link>
  );
}
