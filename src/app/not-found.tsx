import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function NotFound() {
  const locale = await getLocale();
  const copy = dictionary[locale];
  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.notFoundTitle} lede={copy.notFoundBody} badge={copy.identityBadge} />
      <section className="section-light">
        <div className="wrap error-page">
          <Link className="btn btn-primary" href="/">
            {copy.backHome}
          </Link>
        </div>
      </section>
    </main>
  );
}
