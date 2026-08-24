import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Mail,
  Camera,
  Calendar,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CallingHours, PhoneNumber } from "@/components/PhoneNumber";
import { site, telHref, whatsappUrl } from "@/data/site";
import { WeaveBackground } from "@/components/WeaveBackground";

export const metadata: Metadata = {
  title: "Contact",
};

type ContactBlockProps = {
  href: string;
  icon: ReactNode;
  label: string;
  description: string;
  detail: ReactNode;
  external?: boolean;
  accent?: boolean;
};

function ContactBlock({
  href,
  icon,
  label,
  description,
  detail,
  external,
  accent,
}: ContactBlockProps) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group flex cursor-pointer flex-col gap-3 rounded-sm border px-5 py-5 transition sm:flex-row sm:items-start sm:gap-4 md:gap-5 md:px-6 md:py-6 ${
        accent
          ? "border-gold/40 bg-wine text-cream shadow-sm hover:border-gold hover:bg-wine-deep"
          : "border-wine/15 bg-white text-ink hover:border-gold/60 hover:shadow-md"
      }`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border ${
          accent
            ? "border-gold/35 bg-wine-deep text-gold-bright"
            : "border-wine/15 bg-cream text-wine"
        }`}
        aria-hidden
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`font-body block text-2xl font-bold leading-tight tracking-wide md:text-3xl ${
            accent ? "text-cream" : "text-wine"
          }`}
        >
          {label}
        </span>
        <span
          className={`mt-1.5 block text-base font-semibold leading-snug md:text-base ${
            accent ? "text-cream/90" : "text-wine/85"
          }`}
        >
          {description}
        </span>
        <span
          className={`mt-2.5 block text-base leading-snug md:text-lg ${
            accent ? "text-cream/90" : "text-ink"
          }`}
        >
          {detail}
        </span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  return (
    <div className="contact-page relative min-h-screen pt-20 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:pt-24 sm:pb-20 md:pt-40 md:pb-16">
      <WeaveBackground intensity={0.35} />
      <div className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <BrandLogo size="lg" className="mb-6" />
        <p className="font-body text-[clamp(2.25rem,5vw,3rem)] font-semibold uppercase tracking-[0.12em] text-wine">
          Contact Us
        </p>
        <h1 className="font-body mt-2 text-4xl text-wine sm:text-5xl md:text-6xl">
          <strong>{site.name}</strong>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink md:text-lg">
          WhatsApp first for Styling and Orders — Call, Email, or Book a Visit.
        </p>

        <div className="mt-10 grid gap-4 sm:gap-5">
          <ContactBlock
            href={whatsappUrl()}
            external
            accent
            icon={<MessageCircle className="h-6 w-6" strokeWidth={1.75} />}
            label="WhatsApp Chat"
            description="Message us for Quick Replies"
            detail={<PhoneNumber tone="onDark" className="block" />}
          />

          <ContactBlock
            href={telHref()}
            icon={<Phone className="h-6 w-6" strokeWidth={1.75} />}
            label="Call / Business Number"
            description=""
            detail={
              <>
                <PhoneNumber tone="onLight" className="block" />
                <span className="mt-2.5 flex flex-col gap-2 pr-20 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 md:pr-0">
                  <span className="font-body text-base font-semibold text-ink">
                    Calling Hours
                  </span>
                  <CallingHours tone="onLight" />
                </span>
              </>
            }
          />

          <ContactBlock
            href={site.instagram.url}
            external
            icon={<Camera className="h-6 w-6" strokeWidth={1.75} />}
            label="Instagram"
            description="Browse the Latest Collection"
            detail={`@${site.instagram.handle}`}
          />

          <ContactBlock
            href={`mailto:${site.email}`}
            icon={<Mail className="h-6 w-6" strokeWidth={1.75} />}
            label="Email"
            description="Write for Orders and Enquiries"
            detail={site.email}
          />

          <ContactBlock
            href={site.bookingUrl}
            external
            icon={<Calendar className="h-6 w-6" strokeWidth={1.75} />}
            label="Book Appointment"
            description="Reserve a visit on Google Calendar"
            detail="Open Booking"
          />

          <ContactBlock
            href={site.whatsapp.groupUrl}
            external
            icon={<Users className="h-6 w-6" strokeWidth={1.75} />}
            label="WhatsApp Group"
            description="Join for updates and new arrivals"
            detail="Community Invite Link"
          />
        </div>
      </div>
    </div>
  );
}
