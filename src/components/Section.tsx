import type { ReactNode } from "react";
import { Reveal } from "@/components/Motion";

export function Section({
  id,
  title,
  intro,
  eyebrow,
  children,
  align = "start",
}: {
  id: string;
  title: string;
  intro?: string;
  eyebrow?: string;
  children: ReactNode;
  align?: "start" | "center";
}) {
  return (
    <section className={align === "center" ? "section section-center" : "section"} id={id} aria-labelledby={`${id}-title`}>
      <Reveal className="section-head">
        {eyebrow ? <p className="eyebrow-gold">{eyebrow}</p> : null}
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="gold-rule" aria-hidden="true" />
        {intro ? <p className="lede">{intro}</p> : null}
      </Reveal>
      {children}
    </section>
  );
}
