import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { SERVICE_KEYS, serviceHref } from "@/lib/constants";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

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

  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap">
        <PageIntro title={copy.meta.servicesTitle} lede={copy.servicesIntro} />
        {SERVICE_KEYS.map((key) => (
          <article className="service-block" id={key} key={key}>
            <h2>{copy.serviceDetails[key].title}</h2>
            <p>{copy.serviceDetails[key].body}</p>
            <Link className="btn btn-primary" href={serviceHref(key)}>
              {key === "store" ? copy.openStore : copy.requestThis}
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
