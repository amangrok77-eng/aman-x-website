import { Building2, Headset, ShieldCheck, ShoppingBag, UserCheck } from "lucide-react";
import { dictionary, type Locale } from "@/lib/i18n";

const ITEMS = [
  ["coverage", Building2],
  ["match", UserCheck],
  ["field", Headset],
  ["store", ShoppingBag],
  ["tracking", ShieldCheck],
] as const;

export function CapabilitiesBand({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const render = (hidden: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {ITEMS.map(([key, Icon]) => (
        <li key={key}>
          <Icon size={18} aria-hidden="true" />
          <span>{copy.capabilities[key]}</span>
          <span className="marquee-sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="capabilities" id="capabilities" aria-label={copy.capabilitiesLabel}>
      <div className="marquee" dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="marquee-inner">
          {render(false)}
          {render(true)}
        </div>
      </div>
    </section>
  );
}
