import type { Metadata } from "next";
import { BadgeCheck, Layers, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { PageIntro } from "@/components/PageIntro";
import { OFFICIAL_SLOGAN } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const VALUE_ICONS = { trust: ShieldCheck, expertise: BadgeCheck, reach: Layers } as const;
const VALUE_KEYS = ["trust", "expertise", "reach"] as const;
const BLOCKS = ["name", "work", "assign"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: dictionary[locale].meta.aboutTitle,
    description: dictionary[locale].meta.aboutDescription,
  };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const copy = dictionary[locale];

  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.aboutTitle} lede={copy.meta.aboutDescription} badge={copy.identityBadge} />

      <section className="section-light">
        <div className="wrap about-layout">
          <Reveal className="about-logo-card">
            <div className="about-logo-aura" aria-hidden="true" />
            <Logo size="about" alt={copy.logoAlt} />
          </Reveal>
          <div className="about-blocks">
            {BLOCKS.map((key, index) => (
              <Reveal as="article" className="about-block" key={key} delay={index * 0.08}>
                <span className="about-block-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{copy.about[`${key}Title`]}</h2>
                  <p>{copy.about[`${key}Body`]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-dark slogan-section" aria-labelledby="about-slogan">
        <div className="wrap slogan-inner">
          <Reveal>
            <p className="eyebrow-gold">{copy.about.sloganTitle}</p>
            <blockquote className="quote" id="about-slogan" lang="ar" dir="rtl">
              {OFFICIAL_SLOGAN}
            </blockquote>
            {locale === "en" ? (
              <p className="lede">
                {copy.sloganLead}AMAN X{copy.sloganTail}
              </p>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="section-tint">
        <div className="wrap">
          <Reveal className="section-head section-center-head">
            <p className="eyebrow-gold">{copy.about.valuesEyebrow}</p>
            <h2>{copy.about.valuesTitle}</h2>
            <span className="gold-rule" aria-hidden="true" />
          </Reveal>
          <Stagger className="points">
            {VALUE_KEYS.map((key) => {
              const Icon = VALUE_ICONS[key];
              return (
                <StaggerItem className="point" key={key}>
                  <div className="point-top">
                    <span className="icon-tile icon-tile-gold">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                  </div>
                  <h3>{copy.about.values[key].title}</h3>
                  <p>{copy.about.values[key].body}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
