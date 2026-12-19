import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ProductGrid } from "@/components/ProductGrid";
import { SampleNotice } from "@/components/SampleNotice";
import { Section } from "@/components/Section";
import { Slogan } from "@/components/Slogan";
import { OFFICIAL_SLOGAN, POINT_KEYS, SERVICE_KEYS, STEP_KEYS, serviceHref } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { loadProducts } from "@/lib/products";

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
  const showMixed = products.source === "supabase" && products.products.some((product) => product.is_sample);

  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap">
        <section className="hero">
          <div>
            <p className="kicker">{copy.heroKicker}</p>
            <h1>
              <Slogan locale={locale} />
            </h1>
            {locale === "en" ? (
              <p className="original-slogan" lang="ar" dir="rtl">
                {OFFICIAL_SLOGAN}
              </p>
            ) : null}
            <p className="lede">{copy.heroLede}</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/support">
                {copy.ctaSupport}
              </Link>
              <Link className="btn btn-ghost" href="/services">
                {copy.ctaServices}
              </Link>
            </div>
          </div>
          <div className="hero-brand">
            <div className="hero-mat">
              <Logo size="hero" alt={copy.logoAlt} priority />
            </div>
          </div>
        </section>

        <ul className="points">
          {POINT_KEYS.map((key) => (
            <li className="point" key={key}>
              <h2>{copy.points[key].title}</h2>
              <p>{copy.points[key].body}</p>
            </li>
          ))}
        </ul>

        <Section id="services" title={copy.servicesHeading} intro={copy.servicesIntro}>
          <div className="card-grid">
            {SERVICE_KEYS.map((key, index) => (
              <Link className="card" href={serviceHref(key)} key={key}>
                <p className="card-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{copy.serviceDetails[key].title}</h3>
                <p>{copy.serviceDetails[key].summary}</p>
                <span className="more">{key === "store" ? copy.openStore : copy.requestThis}</span>
              </Link>
            ))}
          </div>
        </Section>

        <Section id="how" title={copy.howHeading} intro={copy.howIntro}>
          <ul className="steps">
            {STEP_KEYS.map((key) => (
              <li className="step" key={key}>
                <h3>{copy.steps[key].title}</h3>
                <p>{copy.steps[key].body}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <section className="band" aria-labelledby="support-band-title">
        <div className="wrap band-inner">
          <div>
            <div className="rule" aria-hidden="true" />
            <h2 id="support-band-title">{copy.supportBandTitle}</h2>
            <p className="lede">{copy.supportBandBody}</p>
          </div>
          <div className="actions">
            <Link className="btn btn-primary" href="/support?service=technical_support">
              {copy.ctaSupport}
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Section id="store-preview" title={copy.storeHeading} intro={copy.storeIntro}>
          {products.source !== "supabase" ? <SampleNotice locale={locale} source={products.source} /> : null}
          {showMixed ? <SampleNotice locale={locale} source="mixed" /> : null}
          {preview.length > 0 ? (
            <ProductGrid products={preview} locale={locale} />
          ) : (
            <div className="empty">
              <h3>{copy.emptyStoreTitle}</h3>
              <p>{copy.emptyStoreBody}</p>
            </div>
          )}
          <div className="actions">
            <Link className="btn btn-ghost" href="/store">
              {copy.ctaStore}
            </Link>
          </div>
        </Section>

        <div className="split">
          <article>
            <h2>{copy.aboutTeaserTitle}</h2>
            <p>{copy.aboutTeaserBody}</p>
            <div className="actions">
              <Link className="btn btn-ghost" href="/about">
                {copy.aboutMore}
              </Link>
            </div>
          </article>
          <article>
            <h2>{copy.contactTeaserTitle}</h2>
            <p>{copy.contactTeaserBody}</p>
            <div className="actions">
              <Link className="btn btn-ghost" href="/contact">
                {copy.contactMore}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
