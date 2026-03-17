type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="content-grid">
        <p className="eyebrow">{eyebrow}</p>
        <div className="page-copy">
          <h1>{title}</h1>
          <p className="lede compact">{description}</p>
        </div>
      </div>
    </section>
  );
}
