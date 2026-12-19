import { sampleProducts } from "@/lib/sample-products";
import { getSupabase } from "@/lib/supabase";
import type { Product, ProductLoad } from "@/lib/types";

const PRODUCT_COLUMNS =
  "id, name_ar, name_en, description_ar, description_en, category, price_amount, currency_code, is_sample, sort_order";

function asNumber(value: unknown): number | null {
  if (value == null || value === "") return null;
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

function mapProduct(row: Record<string, unknown>): Product | null {
  if (typeof row.id !== "string") return null;
  if (typeof row.name_ar !== "string" || typeof row.name_en !== "string") return null;
  if (typeof row.description_ar !== "string" || typeof row.description_en !== "string") return null;
  if (typeof row.category !== "string" || row.category.length === 0) return null;
  return {
    id: row.id,
    name_ar: row.name_ar,
    name_en: row.name_en,
    description_ar: row.description_ar,
    description_en: row.description_en,
    category: row.category,
    price_amount: asNumber(row.price_amount),
    currency_code: typeof row.currency_code === "string" && row.currency_code ? row.currency_code : null,
    is_sample: row.is_sample === true,
    sort_order: asNumber(row.sort_order) ?? 0,
  };
}

export async function loadProducts(): Promise<ProductLoad> {
  const supabase = getSupabase();
  if (!supabase) return { products: sampleProducts, source: "sample" };

  try {
    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("is_public", true)
      .order("sort_order", { ascending: true });

    if (error || !data) return { products: sampleProducts, source: "error" };

    const products = data
      .map((row) => mapProduct(row as Record<string, unknown>))
      .filter((product): product is Product => product !== null);

    return { products, source: "supabase" };
  } catch {
    return { products: sampleProducts, source: "error" };
  }
}
