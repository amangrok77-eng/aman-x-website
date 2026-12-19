import { HeroItem } from "@/components/Motion";
import { NajdiPattern, SaduBand } from "@/components/Patterns";

export function PageIntro({ title, lede, badge }: { title: string; lede: string; badge?: string }) {
  return (
    <header className="page-hero">
      <NajdiPattern className="page-hero-pattern" />
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
      <div className="wrap page-hero-inner">
        {badge ? (
          <HeroItem delay={0.05}>
            <p className="identity-badge">
              <span className="badge-dot" aria-hidden="true" />
              {badge}
            </p>
          </HeroItem>
        ) : null}
        <HeroItem delay={0.15}>
          <h1>{title}</h1>
        </HeroItem>
        <HeroItem delay={0.25}>
          <span className="gold-rule" aria-hidden="true" />
          <p className="lede">{lede}</p>
        </HeroItem>
      </div>
      <SaduBand className="page-hero-sadu" />
    </header>
  );
}
