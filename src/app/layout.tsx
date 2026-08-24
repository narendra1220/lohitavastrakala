import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Telugu,
  Playfair_Display,
} from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { OfferCard } from "@/components/OfferCard";
import { OfferProvider } from "@/components/OfferProvider";
import { SareePatternBackdrop } from "@/components/SareePatternBackdrop";
import { site } from "@/data/site";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Cormorant_Garamond({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const telugu = Noto_Serif_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Handloom Sarees`,
    template: `%s | ${site.name}`,
  },
  description:
    "Lohita VastraKala — handloom sarees for every celebration. Talk on WhatsApp, Call, or Book a Slot.",
  icons: {
    icon: "/logo-main.png",
    apple: "/logo-main.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${telugu.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col font-[family-name:var(--font-body)] text-[1.2rem] leading-relaxed">
        <OfferProvider>
          <SareePatternBackdrop />
          <Header />
          <main className="relative z-0 flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <OfferCard />
        </OfferProvider>
      </body>
    </html>
  );
}
