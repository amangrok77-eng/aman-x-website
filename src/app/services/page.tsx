import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Briefcase, Building2, Check, Headset, House, ShoppingBag, type LucideIcon } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Motion";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Section } from "@/components/Section";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { SERVICE_KEYS, serviceHref, type ServiceKey } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const ICONS: Record<ServiceKey, LucideIcon> = {
  home: House,
  projects: Briefcase,
  companies: Building2,
  technical_support: Headset,
  store: ShoppingBag,
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: dictionary[locale].meta.servicesTitle,
    description: dictionary[locale].meta.servicesDescription,
  };
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.servicesTitle} lede={copy.servicesIntro} badge={copy.identityBadge} />
      <section className="section-light">
        <div className="wrap">
          <Section id="explorer" title={copy.servicesHeading} eyebrow={copy.servicesEyebrow}>
            <Reveal>
              <ServiceExplorer locale={locale} detailed />
            </Reveal>
          </Section>
        </div>
      </section>
      <section className="section-tint">
        <div className="wrap service-list">
          {SERVICE_KEYS.map((key, index) => {
            const Icon = ICONS[key];
            const h = copy.serviceHighlights[key];
            return (
              <Reveal as="article" className={index % 2 ? "service-block is-reversed" : "service-block"} key={key}>
                <div className="service-block-anchor" id={key} aria-hidden="true" />
                <div className="service-block-visual" aria-hidden="true">
                  <span className="service-block-index">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={64} strokeWidth={1.2} />
                </div>
                <div className="service-block-copy">
                  <h2>{copy.serviceDetails[key].title}</h2>
                  <span className="gold-rule" aria-hidden="true" />
                  <p>{copy.serviceDetails[key].body}</p>
                  <ul className="explorer-highlights">
                    {[h.a, h.b, h.c].map((text) => (
                      <li key={text}>
                        <span className="check" aria-hidden="true">
                          <Check size={14} />
                        </span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="actions">
                    <Link className="btn btn-primary" href={serviceHref(key)}>
                      <span>{key === "store" ? copy.openStore : copy.requestThis}</span>
                      <Arrow size={18} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="section-light how-section">
        <div className="wrap">
          <Section id="how" title={copy.howHeading} intro={copy.howIntro} eyebrow={copy.howEyebrow} align="center">
            <ProcessSteps locale={locale} />
          </Section>
        </div>
      </section>
    </main>
  );
}
