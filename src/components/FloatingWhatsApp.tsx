"use client";

import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(26,18,16,0.28)] transition hover:scale-105 hover:bg-[#1ebe57] bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-8 md:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))]"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2} />
    </a>
  );
}
