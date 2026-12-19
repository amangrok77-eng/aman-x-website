import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageSquare } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Motion";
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
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <main id="main" className="page" tabIndex={-1}>
      <PageIntro title={copy.meta.storeTitle} lede={copy.storeIntro} badge={copy.identityBadge} />
      <section className="section-light">
        <div className="wrap store-page">
          <Reveal className="store-note">
            <MessageSquare size={18} aria-hidden="true" />
            <p>{copy.paymentNote}</p>
          </Reveal>
          {products.products.length > 0 ? (
            <ProductGrid products={products.products} locale={locale} headingLevel="h2" />
          ) : (
            <div className="empty">
              <h2>{copy.emptyStoreTitle}</h2>
              <p>{copy.emptyStoreBody}</p>
              <div className="actions actions-center">
                <Link className="btn btn-primary" href="/contact">
                  <span>{copy.contactMore}</span>
                  <Arrow size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
