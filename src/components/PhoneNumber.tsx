import { formatPhoneDisplay, site } from "@/data/site";

const digitsClass =
  "phone-digits text-2xl sm:text-[1.7rem]";

const hoursClass =
  "hours-line inline-block font-body text-lg font-semibold sm:text-xl max-md:max-w-[calc(100vw-8.5rem)]";

export function PhoneNumber({
  tone,
  className = "",
}: {
  tone: "onDark" | "onLight";
  className?: string;
}) {
  const color = tone === "onDark" ? "text-cream" : "text-wine";
  return (
    <span className={`${digitsClass} ${color} ${className}`}>
      {formatPhoneDisplay(site.businessPhone)}
    </span>
  );
}

export function CallingHours({
  tone,
  className = "",
}: {
  tone: "onDark" | "onLight";
  className?: string;
}) {
  const color = tone === "onDark" ? "text-cream" : "text-ink";
  return (
    <span className={`${hoursClass} ${color} ${className}`}>
      {site.callingHours.label} · {site.callingHours.detail}
    </span>
  );
}
