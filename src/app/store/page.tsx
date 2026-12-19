import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProductGrid } from "@/components/ProductGrid";
import { SampleNotice } from "@/components/SampleNotice";
import { dictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { loadProducts } from "@/lib/products";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: dictionary[locale].meta.storeTitle,
    description: dictionary[locale].meta.storeDescription,
  };
}

export default async function StorePage() {
  const locale = await getLocale();
  const copy = dictionary[locale];
  const products = await loadProducts();
  const showMixed = products.source === "supabase" && products.products.some((product) => product.is_sample);

  return (
    <main id="main" className="page" tabIndex={-1}>
      <div className="wrap">
        <PageIntro title={copy.meta.storeTitle} lede={copy.storeIntro} />
        <p className="payment-note">{copy.paymentNote}</p>
        {products.source !== "supabase" ? <SampleNotice locale={locale} source={products.source} /> : null}
        {showMixed ? <SampleNotice locale={locale} source="mixed" /> : null}
        {products.products.length > 0 ? (
          <ProductGrid products={products.products} locale={locale} headingLevel="h2" />
        ) : (
          <div className="empty">
            <h2>{copy.emptyStoreTitle}</h2>
            <p>{copy.emptyStoreBody}</p>
          </div>
        )}
      </div>
    </main>
  );
}
