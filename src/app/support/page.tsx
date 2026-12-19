import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { RequestForm } from "@/components/RequestForm";
import { Reveal } from "@/components/Motion";
import { parseService } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: dictionary[locale].meta.supportTitle,
    description: dictionary[locale].meta.supportDescription,
  };
}

export default async function SupportPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const params = await searchParams;
  const service = parseService(params.service);

  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.supportTitle} lede={copy.supportPage.lede} badge={copy.identityBadge} />
      <section className="section-light">
        <div className="wrap form-layout">
          <Reveal className="form-col">
            <RequestForm locale={locale} initialService={service} />
          </Reveal>
          <Reveal as="article" className="aside-stack" delay={0.12}>
            <aside className="aside-card aside-card-dark">
              <h2>{copy.supportPage.asideTitle}</h2>
              <ol className="aside-steps">
                {[copy.supportPage.aside1, copy.supportPage.aside2, copy.supportPage.aside3].map((text, index) => (
                  <li key={text}>
                    <span className="aside-step-num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
