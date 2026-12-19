import type { Product } from "@/lib/types";

/**
 * Display samples used only when Supabase is not configured or the product
 * read fails. Prices are intentionally empty. These are not a real catalog.
 */
export const sampleProducts: Product[] = [
  {
    id: "sample-router",
    name_ar: "جهاز توجيه",
    name_en: "Router",
    description_ar:
      "مثال على منتج شبكي ممكن يتعرض في المتجر. هذا المحتوى تجريبي، والوصف والسعر النهائيين يضيفهم المالك.",
    description_en:
      "An example of a network product the store can list. This is sample content. The owner adds the final description and price.",
    category: "network",
    price_amount: null,
    currency_code: null,
    is_sample: true,
    sort_order: 1,
  },
  {
    id: "sample-access-point",
    name_ar: "نقطة وصول",
    name_en: "Access point",
    description_ar:
      "مثال على جهاز يغطي الاتصال داخل الموقع. مو منتج معروض للبيع بهالوصف، والسعر غير مضاف.",
    description_en:
      "An example of a device that extends coverage on site. It is not a product for sale under this description, and no price is set.",
    category: "devices",
    price_amount: null,
    currency_code: null,
    is_sample: true,
    sort_order: 2,
  },
  {
    id: "sample-cable",
    name_ar: "كيبل شبكة",
    name_en: "Network cable",
    description_ar:
      "مثال على مستلزم شبكة. الطول والنوع والسعر يحددها المالك لما يضيف المنتج الفعلي.",
    description_en:
      "An example of a network supply. The owner sets the length, type, and price when the real product is added.",
    category: "accessories",
    price_amount: null,
    currency_code: null,
    is_sample: true,
    sort_order: 3,
  },
  {
    id: "sample-switch",
    name_ar: "محول شبكة",
    name_en: "Network switch",
    description_ar:
      "مثال على محول يربط أكثر من جهاز. المحتوى للعرض داخل واجهة المتجر فقط.",
    description_en:
      "An example of a switch that connects several devices. The content is only here so the store layout can be reviewed.",
    category: "network",
    price_amount: null,
    currency_code: null,
    is_sample: true,
    sort_order: 4,
  },
];
