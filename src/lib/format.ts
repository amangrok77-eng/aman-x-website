import type { Locale } from "@/lib/i18n";

export function formatPrice(
  amount: number | null,
  currency: string | null,
  locale: Locale,
  missingLabel: string,
): string {
  if (amount == null) return missingLabel;
  if (currency && /^[A-Z]{3}$/.test(currency)) {
    try {
      return new Intl.NumberFormat(locale === "ar" ? "ar" : "en", {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      return `${amount} ${currency}`;
    }
  }
  if (currency) return `${amount} ${currency}`;
  return String(amount);
}

export function productText(
  product: { name_ar: string; name_en: string; description_ar: string; description_en: string },
  locale: Locale,
): { name: string; description: string } {
  if (locale === "ar") {
    return { name: product.name_ar, description: product.description_ar };
  }
  return { name: product.name_en, description: product.description_en };
}

export function cleanQueryText(value: string | undefined, max = 80): string | undefined {
  if (!value) return undefined;
  const clean = value.replace(/\s+/g, " ").trim().slice(0, max);
  return clean || undefined;
}
