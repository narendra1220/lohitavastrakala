import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  formatInr,
  getProduct,
  getRelated,
  products,
} from "@/data/products";
import { site, whatsappUrl } from "@/data/site";
import { SareeSwatch } from "@/components/SareeSwatch";
import { ProductCard } from "@/components/ProductCard";
import { WeaveBackground } from "@/components/WeaveBackground";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Saree" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(product);
  const orderMsg = `Hi ${site.name}, I'm interested in "${product.name}" (${product.weave}) — ${formatInr(product.price)}.`;

  return (
    <div className="relative min-h-screen pt-20 pb-16 sm:pt-24 sm:pb-20 md:pt-40">
      <WeaveBackground intensity={0.3} />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
        <SareeSwatch
          product={product}
          className="min-h-[420px] w-full rounded-sm border border-wine/10 shadow-lg md:min-h-[560px]"
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-wine">
            {product.weave}
          </p>
          <h1 className="font-display mt-2 text-4xl text-wine md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-ink">
            {formatInr(product.price)}
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink">
            {product.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(orderMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer rounded-full bg-wine px-6 py-3 text-sm font-semibold text-cream transition hover:bg-wine-deep"
            >
              Order on WhatsApp
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer rounded-full border border-wine/25 px-6 py-3 text-sm font-semibold text-wine transition hover:bg-wine hover:text-cream"
            >
              Ask on Instagram
            </a>
          </div>
          <Link
            href="/shop"
            className="mt-8 inline-block text-sm font-medium text-ink underline-offset-4 hover:text-wine hover:underline"
          >
            ← Back to collection
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <div className="relative z-10 mx-auto mt-20 max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl text-wine">Related weaves</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
