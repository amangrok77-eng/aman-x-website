import { OWNER_FIELD_KEYS } from "@/lib/constants";
import { dictionary, type Locale } from "@/lib/i18n";

export function OwnerDetails({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  return (
    <section className="owner" id="owner-details" aria-labelledby="owner-heading">
      <h2 id="owner-heading">{copy.owner.heading}</h2>
      <p>{copy.owner.intro}</p>
      <dl className="owner-list">
        {OWNER_FIELD_KEYS.map((key) => (
          <div key={key}>
            <dt>{copy.owner.fields[key].label}</dt>
            <dd>{copy.owner.fields[key].status}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
