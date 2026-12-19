import { dictionary, type Locale } from "@/lib/i18n";
import type { ProductSource } from "@/lib/types";

export function SampleNotice({
  locale,
  source,
}: {
  locale: Locale;
  source: ProductSource | "mixed";
}) {
  const copy = dictionary[locale];
  const text =
    source === "error" ? copy.sampleError : source === "mixed" ? copy.sampleMixed : copy.sampleFallback;
  return (
    <p className="notice" data-testid="sample-notice">
      {text}
    </p>
  );
}
