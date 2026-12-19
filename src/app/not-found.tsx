import Link from "next/link";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function NotFound() {
  const locale = await getLocale();
  const copy = dictionary[locale];
  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap error-page">
        <h1>{copy.meta.notFoundTitle}</h1>
        <p className="lede">{copy.notFoundBody}</p>
        <div>
          <Link className="btn btn-primary" href="/">
            {copy.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
