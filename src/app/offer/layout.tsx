import type { Metadata } from "next";
import { defaultOffer } from "@/data/offer";

export const metadata: Metadata = {
  title: defaultOffer.navLabel,
  description: `${defaultOffer.title} ${defaultOffer.highlight}. ${defaultOffer.body}`,
};

export default function OfferLayout({ children }: LayoutProps<"/offer">) {
  return children;
}
