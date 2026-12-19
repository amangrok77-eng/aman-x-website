import type { Product } from "@/lib/types";

/**
 * Display catalog used only when Supabase is not configured or the product
 * read fails. Prices are intentionally empty and shown as "price on request".
 */
export const sampleProducts: Product[] = [
  {
    id: "sample-router",
    name_ar: "جهاز توجيه لاسلكي",
    name_en: "Wireless router",
    description_ar: "جهاز توجيه لتوزيع الاتصال اللاسلكي داخل المنزل أو المكتب، بمواصفات تُحدَّد حسب الاحتياج.",
    description_en: "A router for distributing wireless connectivity across a home or office, with specifications selected to suit your needs.",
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
    description_ar: "نقطة وصول لتوسيع تغطية الشبكة اللاسلكية في المواقع السكنية والتجارية.",
    description_en: "An access point that extends wireless network coverage across residential and commercial sites.",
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
    description_ar: "كيبلات شبكات للتوصيل السلكي الموثوق بين الأجهزة، بأطوال وأنواع متعددة.",
    description_en: "Network cables for reliable wired connections between devices, available in multiple lengths and types.",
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
    description_ar: "محول شبكة لربط عدة أجهزة ضمن شبكة محلية واحدة بكفاءة واستقرار.",
    description_en: "A network switch that connects multiple devices within a single local network efficiently and reliably.",
    category: "network",
    price_amount: null,
    currency_code: null,
    is_sample: true,
    sort_order: 4,
  },
];
