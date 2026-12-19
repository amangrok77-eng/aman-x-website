import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { OwnerDetails } from "@/components/OwnerDetails";
import { PageIntro } from "@/components/PageIntro";
import { cleanQueryText } from "@/lib/format";
import { dictionary } from "@/lib/i18n";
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

  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap">
        <PageIntro title={copy.meta.contactTitle} lede={copy.contactPage.lede} />
        <div className="form-layout">
          <ContactForm locale={locale} product={product} />
          <OwnerDetails locale={locale} />
        </div>
      </div>
    </main>
  );
}
