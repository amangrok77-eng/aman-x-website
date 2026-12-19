import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NajdiPattern, SaduBand } from "@/components/Patterns";
import { SERVICE_KEYS, serviceHref } from "@/lib/constants";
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
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <SaduBand className="footer-sadu" />
      <NajdiPattern className="footer-pattern" />
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Logo size="footer" alt={copy.logoAlt} />
            <span className="brand-word" lang="en">
              AMAN <span className="brand-x">X</span>
            </span>
          </div>
          <p className="footer-slogan">
            {copy.sloganLead}
            <span lang="en">AMAN X</span>
            {copy.sloganTail}
          </p>
          <p className="footer-muted">{copy.footerBlurb}</p>
          <p className="footer-identity">
            <MapPin size={15} aria-hidden="true" />
            <span>{copy.footerIdentity}</span>
          </p>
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
        <nav aria-label={copy.footerServicesHeading}>
          <h2>{copy.footerServicesHeading}</h2>
          <ul>
            {SERVICE_KEYS.map((key) => (
              <li key={key}>
                <Link href={key === "store" ? "/store" : `/services#${key}`}>{copy.serviceDetails[key].title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-help">
          <h2>{copy.footerContactHeading}</h2>
          <p className="footer-muted">{copy.footerContactBody}</p>
          <Link className="footer-link-arrow" href="/support">
            <span>{copy.footerRequestLink}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
          <Link className="footer-link-arrow" href="/contact">
            <span>{copy.footerContactLink}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>
          © {year} {copy.footerMark} · {copy.footerRights}
        </span>
        <span className="footer-base-id">{copy.identityBadge}</span>
      </div>
    </footer>
  );
}
