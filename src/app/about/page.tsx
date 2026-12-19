import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { OwnerDetails } from "@/components/OwnerDetails";
import { PageIntro } from "@/components/PageIntro";
import { OFFICIAL_SLOGAN } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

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
      <div className="wrap">
        <PageIntro title={copy.meta.aboutTitle} lede={copy.meta.aboutDescription} />
        <div className="hero-mat about-logo">
          <Logo size="hero" alt="" />
        </div>
        <section className="service-block" aria-labelledby="about-name">
          <h2 id="about-name">{copy.about.nameTitle}</h2>
          <p>{copy.about.nameBody}</p>
        </section>
        <section className="service-block" aria-labelledby="about-slogan">
          <h2 id="about-slogan">{copy.about.sloganTitle}</h2>
          <blockquote className="quote" lang="ar" dir="rtl">
            {OFFICIAL_SLOGAN}
          </blockquote>
          <p>{copy.about.sloganNote}</p>
          {locale === "en" ? <p className="lede">{copy.sloganLead}AMAN X{copy.sloganTail}</p> : null}
        </section>
        <section className="service-block" aria-labelledby="about-work">
          <h2 id="about-work">{copy.about.workTitle}</h2>
          <p>{copy.about.workBody}</p>
        </section>
        <section className="service-block" aria-labelledby="about-assign">
          <h2 id="about-assign">{copy.about.assignTitle}</h2>
          <p>{copy.about.assignBody}</p>
        </section>
        <div className="owner-wrap">
          <OwnerDetails locale={locale} />
        </div>
      </div>
    </main>
  );
}
