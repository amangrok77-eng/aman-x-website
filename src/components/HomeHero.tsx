import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Headset, House, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/Logo";
import { HeroItem } from "@/components/Motion";
import { NajdiPattern } from "@/components/Patterns";
import { Slogan } from "@/components/Slogan";
import { OFFICIAL_SLOGAN } from "@/lib/constants";
import { dictionary, type Locale } from "@/lib/i18n";

export function HomeHero({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <NajdiPattern className="hero-pattern" />
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
      <div className="orb orb-c" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <HeroItem delay={0.05}>
            <p className="identity-badge">
              <span className="badge-dot" aria-hidden="true" />
              {copy.identityBadge}
            </p>
          </HeroItem>
          <HeroItem delay={0.18}>
            <h1 id="hero-title">
              <Slogan locale={locale} />
            </h1>
          </HeroItem>
          {locale === "en" ? (
            <HeroItem delay={0.26}>
              <p className="original-slogan" lang="ar" dir="rtl">
                {OFFICIAL_SLOGAN}
              </p>
            </HeroItem>
          ) : null}
          <HeroItem delay={0.32}>
            <p className="lede">{copy.heroLede}</p>
          </HeroItem>
          <HeroItem delay={0.44}>
            <div className="actions">
              <Link className="btn btn-primary" href="/support">
                <span>{copy.ctaSupport}</span>
                <Arrow size={18} aria-hidden="true" />
              </Link>
              <Link className="btn btn-outline-light" href="/services">
                {copy.ctaServices}
              </Link>
            </div>
          </HeroItem>
        </div>

        <HeroItem className="hero-visual" delay={0.3}>
          <div className="hero-stage">
            <div className="hero-aura" aria-hidden="true" />
            <div className="hero-ring hero-ring-outer" aria-hidden="true" />
            <div className="hero-ring hero-ring-inner" aria-hidden="true" />
            <div className="hero-arch" aria-hidden="true" />
            <div className="hero-frame">
              <Logo size="hero" alt={copy.logoAlt} priority />
            </div>
            <div className="chip chip-1">
              <span className="chip-icon"><Headset size={16} aria-hidden="true" /></span>
              <span>{copy.heroChips.technician}</span>
            </div>
            <div className="chip chip-2">
              <span className="chip-icon"><House size={16} aria-hidden="true" /></span>
              <span>{copy.heroChips.coverage}</span>
            </div>
            <div className="chip chip-3">
              <span className="chip-icon"><ShoppingBag size={16} aria-hidden="true" /></span>
              <span>{copy.heroChips.store}</span>
            </div>
          </div>
        </HeroItem>
      </div>
      <a className="scroll-indicator" href="#capabilities" aria-label={copy.scrollHint}>
        <span>{copy.scrollHint}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
