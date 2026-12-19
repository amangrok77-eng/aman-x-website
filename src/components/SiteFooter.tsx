import Link from "next/link";
import { Logo } from "@/components/Logo";
import { OWNER_FIELD_KEYS } from "@/lib/constants";
import { dictionary, type Locale } from "@/lib/i18n";

const LINKS = [
  ["/", "home"],
  ["/services", "services"],
  ["/support", "support"],
  ["/store", "store"],
  ["/about", "about"],
  ["/contact", "contact"],
] as const;

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const brief = OWNER_FIELD_KEYS.filter((key) => key === "phone" || key === "email" || key === "coverage");

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo size="footer" alt={copy.logoAlt} />
          <p className="footer-muted footer-copy">{copy.footerBlurb}</p>
        </div>
        <nav aria-label={copy.navLabel}>
          <h2>{copy.navLabel}</h2>
          <ul>
            {LINKS.map(([href, key]) => (
              <li key={href}>
                <Link href={href}>{copy.nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{copy.owner.heading}</h2>
          <ul>
            {brief.map((key) => (
              <li key={key}>
                {copy.owner.fields[key].label}: {copy.owner.fields[key].status}
              </li>
            ))}
          </ul>
          <p className="footer-more">
            <Link href="/contact#owner-details">{copy.footerOwnerLink}</Link>
          </p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>{copy.footerMark}</span>
        <span>{copy.footerNote}</span>
      </div>
    </footer>
  );
}
