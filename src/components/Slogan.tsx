import { dictionary, type Locale } from "@/lib/i18n";

export function Slogan({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  return (
    <>
      {copy.sloganLead}
      <span lang="en">AMAN X</span>
      {copy.sloganTail}
    </>
  );
}
