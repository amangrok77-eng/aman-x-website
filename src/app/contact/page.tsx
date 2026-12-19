import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Wrench } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Motion";
import { PageIntro } from "@/components/PageIntro";
import { cleanQueryText } from "@/lib/format";
import { dictionary, fill } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: dictionary[locale].meta.contactTitle,
    description: dictionary[locale].meta.contactDescription,
  };
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const params = await searchParams;
  const product = cleanQueryText(params.product);
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.contactTitle} lede={copy.contactPage.lede} badge={copy.identityBadge} />
      <section className="section-light">
        <div className="wrap form-layout">
          <Reveal className="form-col">
            {product ? <p className="notice">{fill(copy.contactPage.productNote, { product })}</p> : null}
            <ContactForm locale={locale} product={product} />
          </Reveal>
          <Reveal as="article" className="aside-stack" delay={0.12}>
            <aside className="aside-card">
              <h2>{copy.contactPage.asideTitle}</h2>
              <ul className="aside-list">
                {[copy.contactPage.aside1, copy.contactPage.aside2, copy.contactPage.aside3].map((text) => (
                  <li key={text}>
                    <span className="check" aria-hidden="true">
                      <Check size={14} />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </aside>
            <aside className="aside-card aside-card-dark">
              <span className="icon-tile icon-tile-gold">
                <Wrench size={22} aria-hidden="true" />
              </span>
              <h2>{copy.contactPage.requestTitle}</h2>
              <p>{copy.contactPage.requestBody}</p>
              <Link className="btn btn-gold" href="/support">
                <span>{copy.headerCta}</span>
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
