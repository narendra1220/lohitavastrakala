import type { ReactNode } from "react";
import type { Metadata } from "next";
import {
  formatPhoneDisplay,
  site,
  telHref,
  whatsappUrl,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${site.name}. How we collect, use, and protect personal information when you browse, enquire, or order.`,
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

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen bg-cream pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-40 md:pb-28">
      <article className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-wine">
          Legal
        </p>
        <h1 className="font-display mt-3 whitespace-nowrap text-[clamp(2.35rem,10.4vw,3.75rem)] font-semibold leading-none text-wine">
          Privacy Policy
        </h1>
        <p className="font-display mt-3 text-2xl font-medium italic text-wine md:text-3xl">
          <strong>{site.name}</strong>
        </p>

        <div className="mt-14 space-y-12 text-xl leading-[1.9] text-ink md:mt-16 md:space-y-16 md:text-2xl">
          <p>
            This Privacy Policy explains how{" "}
            <strong className="italic text-wine">{site.name}</strong> collects,
            uses, stores, and shares personal information when you visit our
            website, make an enquiry, book a visit, or place an order. Please
            read this policy carefully. By accessing our website or contacting
            us, you acknowledge this Privacy Policy.
          </p>

          <LegalSection singleLine title={`About ${site.name}`}>
            <p>
              <strong className="italic text-wine">{site.name}</strong> is a
              saree brand based in India. Our website is an informational
              brochure. It displays collections, product information, and
              prices. It does not include an online shopping cart, customer
              account login, or an on-site payment form. Enquiries and orders
              are handled through WhatsApp, Instagram, telephone, email, or an
              in-person visit booked through Google Calendar. Product prices
              displayed on the website are indicative; the applicable price is
              confirmed off-site at the time of your order.
            </p>
          </LegalSection>

          <LegalSection title="Information We Collect">
            <p>
              We collect personal information that you choose to send to us,
              and limited technical information that may be generated when you
              visit the website.
            </p>
            <p>Information you provide:</p>
            <NumberedList
              items={[
                "Enquiry and order messages, including product interest and occasion details",
                "Contact details you share, such as name, mobile number, email address, and social media handle",
                "Delivery name, mobile number, and address when you place an order",
                "Appointment details if you book a visit",
                "Any other information you voluntarily send by WhatsApp, Instagram, telephone, or email",
              ]}
            />
            <p>
              This website does not operate customer accounts, a shopping cart,
              or an on-site payment or checkout form. We do not collect payment
              card or UPI credentials through this website. Payment arrangements
              are communicated and confirmed off-site.
            </p>
            <p>
              The hosting, development, or public-access environment used to
              serve this website (which may include a tunnelling service) may
              generate ordinary server or access logs, such as Internet Protocol
              (IP) address, browser type, date and time of the request, and the
              pages requested. We do not operate advertising pixels, analytics
              tags, or email newsletters on this website.
            </p>
            <p>
              The website may request promotional offer configuration from a
              remote address. That request is used only to display current offer
              text and is not an advertising or analytics pixel.
            </p>
          </LegalSection>

          <LegalSection title="How We Use Information">
            <p>We use personal information to:</p>
            <NumberedList
              items={[
                "Respond to enquiries and confirm product availability and prices",
                "Process and fulfil orders",
                "Arrange shipping and delivery",
                "Schedule and manage visits",
                "Communicate about an order or enquiry you have initiated",
                "Comply with applicable legal, tax, and accounting requirements",
                "Protect the website and our business against misuse or unlawful activity",
              ]}
            />
          </LegalSection>

          <LegalSection title="WhatsApp, Instagram, Telephone, and Email">
            <p>
              When you contact us through WhatsApp, Instagram, telephone, or
              email, the message and the contact details you include are
              received by us on those channels. Those platforms process the
              communication under their own terms and privacy policies.
            </p>
            <p>
              If you join our WhatsApp community group, WhatsApp (Meta
              Platforms) will process your WhatsApp account information and
              group messages in accordance with WhatsApp&apos;s policies. We
              may see your display name and the messages you send in the group.
            </p>
          </LegalSection>

          <LegalSection title="Google Calendar Bookings">
            <p>
              If you reserve a visit through the Google Calendar booking link
              on this website, Google will process the appointment details you
              submit, which may include your name, contact information, and
              preferred time. That processing is subject to Google&apos;s terms
              and privacy policy.
            </p>
          </LegalSection>

          <LegalSection title="Cookies and Local Storage">
            <p>
              This website does not use advertising, analytics, or tracking
              cookies, and it does not set a first-party cookie banner for
              marketing consent.
            </p>
            <p>
              Your browser may store a temporary session value (session storage)
              so that a promotional offer notice is not shown again during the
              same visit after you dismiss it. That value remains on your device
              and is cleared when the browser session ends.
            </p>
            <p>
              The website platform or hosting environment may use strictly
              technical cookies if required for ordinary operation. We do not
              use those cookies to build advertising profiles.
            </p>
          </LegalSection>

          <LegalSection title="Third-Party Services">
            <p>
              Our website links to or works with third-party services,
              including:
            </p>
            <NumberedList
              items={[
                "WhatsApp",
                "Instagram",
                "Google Calendar",
                "Telephone and email service providers",
                "Hosting, content-delivery, or public-access / tunnelling services used to make the website available",
              ]}
            />
            <p>
              <strong className="italic text-wine">{site.name}</strong> does not
              control these third-party services and is not responsible for
              their content, availability, policies, or practices.
            </p>
            <p>
              Your use of third-party services may be subject to their own
              terms and privacy policies.
            </p>
          </LegalSection>

          <LegalSection title="Sharing of Information">
            <p>We do not sell personal information.</p>
            <p>We may share personal information only as needed to:</p>
            <NumberedList
              items={[
                "Arrange delivery through courier or logistics partners (name, mobile number, and delivery address)",
                "Operate the communication and booking channels you choose to use",
                "Comply with a legal obligation, court order, or lawful request by a public authority",
                "Protect our rights, customers, or the security of the website",
              ]}
            />
          </LegalSection>

          <LegalSection title="Data Retention">
            <p>
              We retain enquiry, order, and delivery records for as long as
              needed to fulfil the order or enquiry, handle returns or disputes,
              and meet applicable legal, tax, and accounting requirements in
              India. We then delete or irreversibly anonymise the information
              where we no longer have a legitimate need to keep it. Messages you
              send on WhatsApp, Instagram, email, or similar channels may also
              remain in those platforms according to their retention practices.
            </p>
          </LegalSection>

          <LegalSection title="Your Rights">
            <p>
              <strong className="italic text-wine">{site.name}</strong> is
              based in India. This Privacy Policy is intended to meet our
              obligations under the Information Technology Act, 2000 (and rules
              framed under it) and the Digital Personal Data Protection Act,
              2023, as they apply to us.
            </p>
            <p>Subject to applicable law, you may:</p>
            <NumberedList
              items={[
                "Request access to the personal information we hold about you",
                "Request correction of inaccurate or incomplete personal information",
                "Request erasure of personal information that we no longer need to retain",
                "Withdraw consent for processing that is based on consent, without affecting processing already completed",
                "Raise a grievance relating to the handling of your personal information",
              ]}
            />
            <p>
              To exercise these rights, contact us using the details below. We
              may need to verify your identity before acting on a request. Some
              requests may be refused or limited where we are required to retain
              information by law or to complete an order.
            </p>
          </LegalSection>

          <LegalSection title="Children's Information">
            <p>
              Our website and services are directed at adults. We do not
              knowingly collect personal information from children. Under the
              Digital Personal Data Protection Act, 2023, a child is a person
              under eighteen years of age. If you believe a child has provided
              personal information to us, please contact us and we will delete
              it where we are not required by law to retain it.
            </p>
          </LegalSection>

          <LegalSection title="Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes to our website, business, communication channels, or
              applicable legal requirements. The updated policy will be
              published on this page.
            </p>
          </LegalSection>

          <LegalSection title="Contact us">
            <p>
              If you have any questions regarding this Privacy Policy, or if
              you wish to exercise your rights or raise a grievance, please
              contact us:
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
              <br />
              Telephone:{" "}
              <a
                href={telHref()}
                className="font-ui text-wine underline decoration-wine/40 underline-offset-4 transition hover:decoration-wine"
              >
                {formatPhoneDisplay()}
              </a>
              <br />
              WhatsApp:{" "}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-wine underline decoration-wine/40 underline-offset-4 transition hover:decoration-wine"
              >
                {formatPhoneDisplay()}
              </a>
            </p>
          </LegalSection>
        </div>
      </article>
    </div>
  );
}
