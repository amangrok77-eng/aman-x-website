export function PageIntro({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="page-intro">
      <div className="rule" aria-hidden="true" />
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}
