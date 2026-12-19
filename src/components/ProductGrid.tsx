"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cable, Network, Router, type LucideIcon } from "lucide-react";
import { formatPrice, productText } from "@/lib/format";
import { dictionary, type Locale } from "@/lib/i18n";
import type { Product } from "@/lib/types";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  network: Network,
  devices: Router,
  accessories: Cable,
};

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
  const reduce = useReducedMotion();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="product-grid">
      {products.map((product, index) => {
        const text = productText(product, locale);
        const price = formatPrice(product.price_amount, product.currency_code, locale, copy.priceMissing);
        const Icon = CATEGORY_ICONS[product.category] ?? Network;
        return (
          <motion.article
            className="product"
            key={product.id}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: (index % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -8 }}
          >
            <div className="product-visual" aria-hidden="true">
              <span className="product-icon">
                <Icon size={40} strokeWidth={1.4} />
              </span>
              <span className="product-cat">{categoryLabel(product.category, locale)}</span>
            </div>
            <div className="product-body">
              <Heading>{text.name}</Heading>
              <p>{text.description}</p>
              <div className="product-foot">
                <p className={product.price_amount == null ? "price is-request" : "price"}>{price}</p>
                <Link className="product-link" href={`/contact?product=${encodeURIComponent(text.name)}`}>
                  <span>{copy.inquire}</span>
                  <Arrow size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
