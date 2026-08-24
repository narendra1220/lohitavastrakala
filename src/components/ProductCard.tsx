import Link from "next/link";
import { type Product } from "@/data/products";
import { SareeSwatch } from "@/components/SareeSwatch";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-sm border border-wine/10 bg-white shadow-sm transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg"
    >
      <SareeSwatch
        product={product}
        className="aspect-[3/4] w-full transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="space-y-1 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-wine">
          {product.weave}
        </p>
        <h3 className="font-display text-xl leading-snug text-wine group-hover:text-wine-deep">
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
