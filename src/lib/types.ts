export type Product = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  category: string;
  price_amount: number | null;
  currency_code: string | null;
  is_sample: boolean;
  sort_order: number;
};

export type ProductSource = "supabase" | "sample" | "error";

export type ProductLoad = {
  products: Product[];
  source: ProductSource;
};
