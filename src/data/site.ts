export const site = {
  name: "Lohita VastraKala",
  taglineTe: "ప్రతి వేడుక, ఒక అలంకరణ",
  taglineEn: "Every Celebration, An Adornment",
  email: "support@lohitavastrakala.com",
  businessPhone: "7095699909",
  bookingUrl: "https://calendar.app.google/wiqa3sSczkrumxBPA",
  callingHours: {
    label: "9 AM – 11 PM",
    detail: "Every Day",
  },
  whatsapp: {
    number: "917095699909",
    /** Direct chat CTA (pre-set business message link). */
    chatUrl: "https://wa.me/message/J5CIF7H3MVF7G1",
    /** Community group invite. */
    groupUrl: "https://chat.whatsapp.com/J7VxQ5WcPx7IMUociyonqj",
    label: "WhatsApp",
  },
  instagram: {
    handle: "lohitavastrakala",
    url: "https://www.instagram.com/lohitavastrakala/",
  },
  founder: "Sai Krishna Rao",
  legalNav: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

/**
 * WhatsApp click-to-chat.
 * With a message: opens wa.me with prefilled text (occasion / product context).
 * Without: uses the business pre-set chat link.
 */
export function whatsappUrl(message?: string) {
  if (message?.trim()) {
    return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message.trim())}`;
  }
  return site.whatsapp.chatUrl;
}

export function formatPhoneDisplay(phone = site.businessPhone) {
  const digits = phone.replace(/\D/g, "");
  const local =
    digits.startsWith("91") && digits.length >= 12 ? digits.slice(-10) : digits;
  if (local.length === 10) {
    return `${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return phone;
}

export function telHref(phone = site.businessPhone) {
  const digits = phone.replace(/\D/g, "");
  const withCountry =
    digits.startsWith("91") && digits.length >= 12 ? digits : `91${digits}`;
  return `tel:+${withCountry}`;
}
