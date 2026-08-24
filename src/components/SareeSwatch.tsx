import type { CSSProperties } from "react";
import type { Product } from "@/data/products";

const motifs: Record<string, string> = {
  temple: `repeating-linear-gradient(90deg, transparent 0 18px, rgba(255,255,255,.22) 18px 20px),
    repeating-linear-gradient(0deg, transparent 0 28px, rgba(0,0,0,.08) 28px 29px)`,
  zari: `repeating-linear-gradient(135deg, rgba(197,164,110,.45) 0 2px, transparent 2px 14px)`,
  mango: `radial-gradient(circle at 20% 30%, rgba(255,255,255,.25) 0 8%, transparent 9%),
    radial-gradient(circle at 70% 60%, rgba(255,255,255,.2) 0 6%, transparent 7%)`,
  stripe: `repeating-linear-gradient(90deg, transparent 0 12px, rgba(255,255,255,.18) 12px 16px)`,
  check: `repeating-linear-gradient(0deg, transparent 0 16px, rgba(0,0,0,.08) 16px 17px),
    repeating-linear-gradient(90deg, transparent 0 16px, rgba(0,0,0,.08) 16px 17px)`,
  ikat: `repeating-linear-gradient(45deg, transparent 0 10px, rgba(255,255,255,.15) 10px 14px),
    repeating-linear-gradient(-45deg, transparent 0 10px, rgba(0,0,0,.1) 10px 14px)`,
  korvai: `linear-gradient(90deg, transparent 70%, rgba(0,0,0,.25) 70% 78%, rgba(197,164,110,.5) 78%)`,
  peacock: `radial-gradient(ellipse at 50% 80%, rgba(197,164,110,.35) 0 20%, transparent 45%)`,
  jamdani: `radial-gradient(circle at 30% 40%, rgba(114,47,55,.2) 0 3%, transparent 4%),
    radial-gradient(circle at 65% 55%, rgba(114,47,55,.18) 0 2.5%, transparent 3.5%)`,
  brocade: `repeating-linear-gradient(30deg, rgba(197,164,110,.3) 0 3px, transparent 3px 18px)`,
  butti: `radial-gradient(circle at 25% 35%, rgba(168,169,173,.5) 0 2%, transparent 3%),
    radial-gradient(circle at 60% 70%, rgba(168,169,173,.4) 0 1.5%, transparent 2.5%)`,
  ajrakh: `repeating-linear-gradient(0deg, transparent 0 8px, rgba(255,255,255,.12) 8px 9px),
    repeating-linear-gradient(90deg, transparent 0 8px, rgba(255,255,255,.12) 8px 9px)`,
  patola: `repeating-linear-gradient(45deg, rgba(255,255,255,.2) 0 6px, transparent 6px 20px),
    repeating-linear-gradient(-45deg, rgba(0,0,0,.15) 0 6px, transparent 6px 20px)`,
};

type Props = {
  product: Product;
  className?: string;
};

export function SareeSwatch({ product, className = "" }: Props) {
  const [a, b, c] = product.palette;
  const layers = motifs[product.motif] ?? motifs.ikat;

  return (
    <div
      className={`saree-swatch ${className}`}
      style={
        {
          background: `linear-gradient(145deg, ${a} 0%, ${b} 48%, ${c} 100%)`,
          "--swatch-layers": layers,
        } as CSSProperties
      }
      aria-hidden
    />
  );
}
