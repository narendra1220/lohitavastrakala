"use client";

import { useEffect, useId, useRef } from "react";

type Props = {
  className?: string;
  intensity?: number;
};

export function WeaveBackground({ className = "", intensity = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const patternId = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        el.style.setProperty("--w1", `${y * -0.12 * intensity}px`);
        el.style.setProperty("--w2", `${y * -0.28 * intensity}px`);
        el.style.setProperty("--w3", `${y * -0.45 * intensity}px`);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [intensity]);

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute -inset-[20%] opacity-70 will-change-transform"
        style={{
          transform: "translate3d(0, var(--w1, 0px), 0)",
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent 0,
              transparent 11px,
              color-mix(in srgb, var(--wine) 14%, transparent) 11px,
              color-mix(in srgb, var(--wine) 14%, transparent) 12px
            )`,
        }}
      />
      <div
        className="absolute -inset-[30%] opacity-60 will-change-transform"
        style={{
          transform: "translate3d(0, var(--w2, 0px), 0) rotate(0.4deg)",
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent 0,
              transparent 15px,
              color-mix(in srgb, var(--gold) 22%, transparent) 15px,
              color-mix(in srgb, var(--gold) 22%, transparent) 16px
            )`,
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.18] will-change-transform"
        style={{ transform: "translate3d(0, var(--w3, 0px), 0)" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 2 L46 24 L24 46 L2 24 Z"
              fill="none"
              stroke="#722F37"
              strokeWidth="1.2"
            />
            <path
              d="M24 10 L38 24 L24 38 L10 24 Z"
              fill="none"
              stroke="#C5A46E"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-cream/20 via-transparent to-cream/35" />
    </div>
  );
}
