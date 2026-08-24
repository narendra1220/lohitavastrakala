import type { ReactNode } from "react";
import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${site.name}. Please read these terms before browsing, making an enquiry, or placing an order.`,
};

function SectionTitle({
  children,
  singleLine,
}: {
  children: ReactNode;
  singleLine?: boolean;
}) {
  return (
    <h2
      className={
        singleLine
          ? "font-display mb-5 whitespace-nowrap text-[clamp(1.625rem,7.15vw,2.25rem)] font-bold italic leading-none text-wine md:mb-6"
          : "font-display mb-5 text-3xl font-bold italic leading-snug text-wine md:mb-6 md:text-4xl"
      }
    >
      {children}
    </h2>
  );
}

function LegalSection({
  title,
  children,
  singleLine,
}: {
  title: string;
  children: ReactNode;
  singleLine?: boolean;
}) {
  return (
    <section>
      <SectionTitle singleLine={singleLine}>{title}</SectionTitle>
      <div className="space-y-6 text-xl leading-[1.9] text-ink md:space-y-7 md:text-2xl">
        {children}
      </div>
    </section>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-wine">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export default function TermsPage() {
  return (
    <div className="relative min-h-screen bg-cream pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-40 md:pb-28">
      <article className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-wine">
          Legal
        </p>
        <h1 className="font-display mt-3 whitespace-nowrap text-[clamp(2.35rem,10.4vw,3.75rem)] font-semibold leading-none text-wine">
          Terms of Service
        </h1>
        <p className="font-display mt-3 text-2xl font-medium italic text-wine md:text-3xl">
          <strong>{site.name}</strong>
        </p>

        <div className="mt-14 space-y-12 text-xl leading-[1.9] text-ink md:mt-16 md:space-y-16 md:text-2xl">
          <p>
            Welcome to <strong className="italic text-wine">{site.name}</strong>.
            By accessing our website, you agree to the following Terms of
            Service. Please read these terms carefully before browsing our
            website, making an enquiry, or placing an order.
          </p>

          <LegalSection singleLine title={`About ${site.name}`}>
            <p>
              <strong className="italic text-wine">{site.name}</strong> is a
              saree brand offering thoughtfully curated sarees, including
              handloom and traditional sarees. Our website provides information
              about our products, collections, prices, and services and allows
              customers to make enquiries and place orders through the available
              communication channels.
            </p>
          </LegalSection>

          <LegalSection title="Product Information">
            <p>
              We make every effort to provide accurate information about our
              sarees, including descriptions, photographs, colours, fabrics,
              measurements, and other product details.
            </p>
          </LegalSection>

          <LegalSection title="Product Availability">
            <p>All products are subject to availability. We reserve the right to:</p>
            <NumberedList
              items={[
                "Change or discontinue a product at any time",
                "Limit the quantity available for purchase",
                "Correct errors in product descriptions, pricing, or availability",
                "Cancel an order if a product is unavailable or an error has occurred",
              ]}
            />
            <p>
              If an order cannot be fulfilled, we will inform the customer as
              soon as possible.
            </p>
          </LegalSection>

          <LegalSection title="Prices">
            <p>
              Product prices are subject to change without prior notice. The
              applicable price will be communicated or confirmed at the time of
              your order. Any applicable shipping charges or other additional
              charges will be communicated to the customer before the order is
              finalized.
            </p>
          </LegalSection>

          <LegalSection title="Orders">
            <p>
              An enquiry or order request submitted through our website,
              WhatsApp, Instagram, phone, or other communication channels does
              not automatically guarantee product availability. An order is
              considered confirmed only after{" "}
              <strong className="italic text-wine">{site.name}</strong> confirms
              the order with the customer. We reserve the right to refuse or
              cancel an order where necessary, including in case of product
              unavailability, incorrect pricing, suspected fraudulent activity,
              or other circumstances.
            </p>
          </LegalSection>

          <LegalSection title="Payment">
            <p>
              Payment arrangements will be communicated and confirmed with the
              customer before the order is finalized.
            </p>
          </LegalSection>

          <LegalSection title="Shipping and Delivery">
            <p>
              We aim to dispatch confirmed orders within the timeframe
              communicated to the customer. Delivery times may vary depending on
              the destination, courier service, weather, holidays, operational
              conditions, or other circumstances beyond our control.
            </p>
            <p>
              <strong className="italic text-wine">{site.name}</strong> is not
              responsible for delays caused by courier or logistics partners,
              incorrect delivery information provided by the customer, or
              circumstances beyond our control. Customers are responsible for
              providing accurate name, mobile number, and delivery address
              information.
            </p>
          </LegalSection>

          <LegalSection title="Returns and Exchanges">
            <p>
              Returns and exchanges are subject to our Return &amp; Exchange
              Policy. Customers are requested to carefully review the product
              details and our return / exchange conditions before confirming an
              order.
            </p>
            <p>
              Any return or exchange request must be made within the timeframe
              specified in our Return &amp; Exchange Policy and must meet the
              applicable conditions.
            </p>
          </LegalSection>

          <LegalSection title="Saree Care">
            <p>
              Customers are responsible for following appropriate care
              instructions for their sarees.{" "}
              <strong className="italic text-wine">{site.name}</strong>{" "}
              recommends following the care instructions provided with the
              product, particularly for handloom, silk, zari, dyed, or other
              delicate sarees.
            </p>
          </LegalSection>

          <LegalSection title="Website Content">
            <p>All content on this website, including:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Brand name and logo</li>
              <li>Text and written content</li>
              <li>Graphics</li>
              <li>Designs</li>
              <li>Other original website material</li>
            </ul>
            <p>
              is owned by or used by{" "}
              <strong className="italic text-wine">{site.name}</strong> and is
              protected by applicable intellectual property laws.
            </p>
            <p>
              You may not copy, reproduce, modify, distribute, publish, or use
              our content for commercial purposes without our prior written
              permission.
            </p>
          </LegalSection>

          <LegalSection title="Acceptable Use">
            <p>You agree not to misuse our website or attempt to:</p>
            <NumberedList
              items={[
                "Gain unauthorized access to our website or systems",
                "Interfere with the operation of the website",
                "Use the website for fraudulent or unlawful activities",
                "Copy or reproduce our content without permission",
                "Submit false or misleading information",
              ]}
            />
            <p>
              We reserve the right to restrict or terminate access to the
              website where necessary.
            </p>
          </LegalSection>

          <LegalSection title="Third-Party Services and Links">
            <p>
              Our website may contain links to or integrations with third-party
              platforms, including social media, communication, courier, or
              other services.
            </p>
            <p>
              <strong className="italic text-wine">{site.name}</strong> does not
              control these third-party services and is not responsible for
              their content, availability, policies, or practices.
            </p>
            <p>
              Your use of third-party services may be subject to their own
              terms and policies.
            </p>
          </LegalSection>

          <LegalSection title="Limitation of Liability">
            <p>
              We make efforts to keep our website and product information
              accurate and available. To the extent permitted by applicable law,{" "}
              <strong className="italic text-wine">{site.name}</strong> will not
              be responsible for losses or delays caused by circumstances beyond
              our control, including courier delays, technical failures, internet
              interruptions, natural events, or actions of third-party service
              providers.
            </p>
          </LegalSection>

          <LegalSection title="Changes to These Terms">
            <p>
              We may update these Terms of Service from time to time to reflect
              changes to our business, website, products, services, or applicable
              legal requirements.
            </p>
          </LegalSection>

          <LegalSection title="Governing Law">
            <p>
              These Terms of Service shall be governed by and interpreted in
              accordance with the applicable laws of India.
            </p>
            <p>
              Any disputes arising in connection with these Terms or our
              services shall be subject to the jurisdiction of the appropriate
              courts in India.
            </p>
          </LegalSection>

          <LegalSection title="Contact us">
            <p>
              If you have any questions regarding these Terms of Service, our
              products, or our services, please contact us:
            </p>
            <p>
              <strong className="italic text-wine">{site.name}</strong>
              <br />
              Email:{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-wine underline decoration-wine/40 underline-offset-4 transition hover:decoration-wine"
              >
                {site.email}
              </a>
            </p>
          </LegalSection>
        </div>
      </article>
    </div>
  );
}
