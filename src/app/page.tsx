import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Headset, MessageSquare, ShieldCheck, UserCheck, Building2 } from "lucide-react";
import { CapabilitiesBand } from "@/components/CapabilitiesBand";
import { HomeHero } from "@/components/HomeHero";
import { Logo } from "@/components/Logo";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { NajdiPattern } from "@/components/Patterns";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProductGrid } from "@/components/ProductGrid";
import { Section } from "@/components/Section";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { POINT_KEYS } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { loadProducts } from "@/lib/products";

const POINT_ICONS = { visit: UserCheck, range: Building2, store: ShieldCheck } as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = dictionary[locale].meta;
  return {
    title: { absolute: meta.homeTitle },
    description: meta.homeDescription,
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const products = await loadProducts();
  const preview = products.products.slice(0, 3);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <main id="main" className="page" tabIndex={-1}>
      <HomeHero locale={locale} />
      <CapabilitiesBand locale={locale} />

      <section className="section-light points-section" aria-labelledby="points-title">
        <div className="wrap">
          <Reveal className="section-head section-head-compact">
            <p className="eyebrow-gold">{copy.identityBadge}</p>
            <h2 id="points-title">{copy.pointsHeading}</h2>
            <span className="gold-rule" aria-hidden="true" />
          </Reveal>
          <Stagger className="points">
            {POINT_KEYS.map((key, index) => {
              const Icon = POINT_ICONS[key];
              return (
                <StaggerItem className="point" key={key}>
                  <div className="point-top">
                    <span className="icon-tile">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span className="point-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{copy.points[key].title}</h3>
                  <p>{copy.points[key].body}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section-dark services-section">
        <NajdiPattern className="section-pattern" />
        <div className="wrap">
          <Section id="services" title={copy.servicesHeading} intro={copy.servicesIntro} eyebrow={copy.servicesEyebrow}>
            <Reveal>
              <ServiceExplorer locale={locale} />
            </Reveal>
          </Section>
        </div>
      </section>

      <section className="section-light how-section">
        <div className="wrap">
          <Section id="how" title={copy.howHeading} intro={copy.howIntro} eyebrow={copy.howEyebrow} align="center">
            <ProcessSteps locale={locale} />
          </Section>
        </div>
      </section>

      <section className="band" aria-labelledby="support-band-title">
        <NajdiPattern className="section-pattern" />
        <div className="orb orb-b" aria-hidden="true" />
        <div className="wrap band-inner">
          <Reveal>
            <p className="eyebrow-gold">{copy.supportBandEyebrow}</p>
            <h2 id="support-band-title">{copy.supportBandTitle}</h2>
            <p className="lede">{copy.supportBandBody}</p>
          </Reveal>
          <Reveal className="actions" delay={0.15}>
            <Link className="btn btn-gold" href="/support?service=technical_support">
              <Headset size={18} aria-hidden="true" />
              <span>{copy.ctaSupport}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-light store-section">
        <div className="wrap">
          <Section id="store-preview" title={copy.storeHeading} intro={copy.storeIntro} eyebrow={copy.storeEyebrow}>
            {preview.length > 0 ? (
              <ProductGrid products={preview} locale={locale} />
            ) : (
              <div className="empty">
                <h3>{copy.emptyStoreTitle}</h3>
                <p>{copy.emptyStoreBody}</p>
              </div>
            )}
            <Reveal className="actions actions-center">
              <Link className="btn btn-outline" href="/store">
                <span>{copy.ctaStore}</span>
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </Reveal>
          </Section>
        </div>
      </section>

      <section className="section-tint teasers-section">
        <div className="wrap split">
          <Reveal as="article" className="teaser teaser-about">
            <div className="teaser-logo">
              <Logo size="about" alt="" />
            </div>
            <div>
              <p className="eyebrow-gold">{copy.aboutTeaserEyebrow}</p>
              <h2>{copy.aboutTeaserTitle}</h2>
              <p>{copy.aboutTeaserBody}</p>
              <div className="actions">
                <Link className="btn btn-outline" href="/about">
                  <span>{copy.aboutMore}</span>
                  <Arrow size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal as="article" className="teaser teaser-contact" delay={0.12}>
            <span className="icon-tile icon-tile-gold">
              <MessageSquare size={24} aria-hidden="true" />
            </span>
            <p className="eyebrow-gold">{copy.contactTeaserEyebrow}</p>
            <h2>{copy.contactTeaserTitle}</h2>
            <p>{copy.contactTeaserBody}</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/contact">
                <span>{copy.contactMore}</span>
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
