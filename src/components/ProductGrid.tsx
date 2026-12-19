import Link from "next/link";
import { formatPrice, productText } from "@/lib/format";
import { dictionary, type Locale } from "@/lib/i18n";
import type { Product } from "@/lib/types";

function categoryLabel(category: string, locale: Locale): string {
  const labels = dictionary[locale].categories;
  if (category === "network" || category === "devices" || category === "accessories") {
    return labels[category];
  }
  return category;
}

export function ProductGrid({
  products,
  locale,
  headingLevel = "h3",
}: {
  products: Product[];
  locale: Locale;
  headingLevel?: "h2" | "h3";
}) {
  const copy = dictionary[locale];
  const Heading = headingLevel;

  return (
    <div className="product-grid">
      {products.map((product) => {
        const text = productText(product, locale);
        const price = formatPrice(product.price_amount, product.currency_code, locale, copy.priceMissing);
        return (
          <article className="product" key={product.id}>
            <p className="eyebrow">{categoryLabel(product.category, locale)}</p>
            {product.is_sample ? <p className="badge">{copy.sampleBadge}</p> : null}
            <Heading>{text.name}</Heading>
            <p>{text.description}</p>
            <p className={product.price_amount == null ? "price is-missing" : "price"}>{price}</p>
            <Link className="btn btn-ghost" href={`/contact?product=${encodeURIComponent(text.name)}`}>
              {copy.inquire}
            </Link>
          </article>
        );
      })}
    </div>
  );
}
