import { CallingHours, PhoneNumber } from "@/components/PhoneNumber";
import { site, telHref, whatsappUrl } from "@/data/site";

/** Quiet contact strip — humans, not a conversion ladder. */
export function QuietReach() {
  return (
    <section
      id="talk-to-us"
      className="relative z-20 border-t border-wine/10 bg-cream px-5 pt-14 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:pt-16 sm:pb-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-3xl text-center md:text-left">
        <p className="font-display text-base font-semibold uppercase tracking-[0.32em] text-wine md:text-lg">
          Talk to us
        </p>
        <h2 className="font-display mt-3 text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] text-wine">
          Reach the house
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink md:text-xl">
          Message or call when you want to talk about a weave, an occasion, or
          the craft — a person answers.
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href={whatsappUrl(
              "Namaste! I’d like to talk about Lohita VastraKala handlooms.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display inline-flex cursor-pointer items-center justify-center rounded-sm bg-wine px-7 py-4 text-lg font-semibold tracking-wide text-cream transition hover:bg-wine-deep"
          >
            Message on WhatsApp
          </a>
          <a
            href={telHref()}
            className="inline-flex cursor-pointer flex-col items-center justify-center rounded-sm bg-wine-deep px-7 py-3.5 text-center text-cream transition hover:bg-wine sm:items-start"
          >
            <span className="font-ui text-base font-semibold text-cream">
              Call
            </span>
            <PhoneNumber tone="onDark" className="mt-0.5" />
          </a>
        </div>

        <p className="mt-5 max-md:pr-24">
          <CallingHours tone="onLight" />
        </p>

        <p className="mt-4">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-base font-medium tracking-wide text-wine underline decoration-gold/55 underline-offset-[6px] transition hover:decoration-gold md:text-lg"
          >
            Book a Slot
          </a>
        </p>
      </div>
    </section>
  );
}
