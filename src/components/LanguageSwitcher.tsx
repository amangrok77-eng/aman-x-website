"use client";

import { useRouter } from "next/navigation";
import { dictionary, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const copy = dictionary[locale];

  function choose(next: Locale) {
    if (next === locale) return;
    document.cookie = `locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.refresh();
  }

  return (
    <div className="lang" role="group" aria-label={copy.languageLabel}>
      <button type="button" lang="ar" aria-pressed={locale === "ar"} onClick={() => choose("ar")}>
        العربية
      </button>
      <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => choose("en")}>
        English
      </button>
    </div>
  );
}
