import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { RequestForm } from "@/components/RequestForm";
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
      <div className="wrap">
        <PageIntro title={copy.meta.supportTitle} lede={copy.supportPage.lede} />
        <div className="form-layout">
          <RequestForm locale={locale} initialService={service} />
          <aside className="aside-card">
            <h2>{copy.supportPage.asideTitle}</h2>
            <ol>
              <li>{copy.supportPage.aside1}</li>
              <li>{copy.supportPage.aside2}</li>
              <li>{copy.supportPage.aside3}</li>
            </ol>
          </aside>
        </div>
      </div>
    </main>
  );
}
