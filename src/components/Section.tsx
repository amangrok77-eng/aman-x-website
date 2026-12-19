import type { ReactNode } from "react";

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <div className="rule" aria-hidden="true" />
        <h2 id={`${id}-title`}>{title}</h2>
        {intro ? <p className="lede">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}
