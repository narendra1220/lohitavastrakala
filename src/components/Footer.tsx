import Link from "next/link";
import Image from "next/image";
import { CallingHours, PhoneNumber } from "@/components/PhoneNumber";
import { site, telHref, whatsappUrl } from "@/data/site";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Story" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-wine-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:gap-12 sm:py-14 md:grid-cols-[1.2fr_auto_auto_1.2fr] md:items-start md:gap-12 md:px-8 md:py-16 lg:gap-16">
        <div>
          <Link href="/" className="inline-block" aria-label={site.name}>
            <Image
              src="/logo-main.png?v=crest-cut"
              alt=""
              width={958}
              height={1006}
              unoptimized
              className="h-20 w-auto bg-transparent object-contain sm:h-24"
              style={{
                background: "none",
                backgroundColor: "transparent",
                filter: "none",
                borderRadius: 0,
                boxShadow: "none",
              }}
            />
          </Link>
          <p className="font-display mt-4 text-xl font-medium tracking-wide text-gold-bright sm:text-2xl">
            <strong>{site.name}</strong>
          </p>
          <p className="mt-1.5 max-w-xs font-[family-name:var(--font-body)] text-base leading-relaxed text-cream/80 sm:text-lg">
            {site.taglineEn}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold-bright uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-3 font-display text-base tracking-wide sm:text-lg">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream transition hover:text-gold-bright"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold-bright uppercase">
            Legal
          </p>
          <ul className="mt-4 space-y-3 font-display text-base tracking-wide sm:text-lg">
            {site.legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream transition hover:text-gold-bright"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pr-[5.5rem] md:pr-0">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold-bright uppercase">
            Reach us
          </p>
          <ul className="mt-4 space-y-5">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <span className="font-display block text-sm tracking-[0.16em] text-gold-bright uppercase">
                  WhatsApp
                </span>
                <span className="mt-1 block font-display text-lg font-medium tracking-wide text-cream transition group-hover:text-gold-bright sm:text-xl">
                  Chat with us
                </span>
              </a>
            </li>
            <li>
              <a href={telHref()} className="group block">
                <span className="font-display block text-sm tracking-[0.16em] text-gold-bright uppercase">
                  Phone
                </span>
                <PhoneNumber tone="onDark" className="mt-1 block" />
                <CallingHours tone="onDark" className="mt-1.5 block" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group block"
              >
                <span className="font-display block text-sm tracking-[0.16em] text-gold-bright uppercase">
                  Email
                </span>
                <span className="mt-1 block break-all font-[family-name:var(--font-body)] text-base text-cream transition group-hover:text-gold-bright sm:text-lg">
                  {site.email}
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <span className="font-display block text-sm tracking-[0.16em] text-gold-bright uppercase">
                  Instagram
                </span>
                <span className="mt-1 block font-display text-base tracking-wide text-cream transition group-hover:text-gold-bright sm:text-lg">
                  @{site.instagram.handle}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/15 px-5 py-4 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] text-center font-[family-name:var(--font-body)] text-sm text-cream/60 sm:text-base md:pb-4">
        © {new Date().getFullYear()} <strong>{site.name}</strong>
      </div>
    </footer>
  );
}
