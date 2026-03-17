import Link from "next/link";
import { homeHighlights, navLinks, products, schedule } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="content-grid hero-grid">
          <div>
            <p className="eyebrow">Baker Street Boxing</p>
            <h1>Train with purpose. Fight with confidence.</h1>
            <p className="lede">
              From first-timers to competitive amateurs, our coaches build sharp
              technique, smart conditioning, and a welcoming community that keeps
              you coming back.
            </p>
            <div className="button-row">
              <Link href="/schedule" className="button">
                View schedule
              </Link>
              <Link href="/contact" className="button button-secondary">
                Book a trial class
              </Link>
            </div>
          </div>
          <aside className="feature-panel">
            <p className="panel-label">This week at the gym</p>
            <ul className="stack-list">
              {schedule.slice(0, 4).map((item) => (
                <li key={`${item.day}-${item.className}`}>
                  <span>{item.day}</span>
                  <strong>{item.className}</strong>
                  <span>{item.time}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid">
          <div className="section-heading">
            <p className="eyebrow">Why members stay</p>
            <h2>A real boxing gym with room for every level.</h2>
          </div>
          <div className="card-grid">
            {homeHighlights.map((highlight) => (
              <article className="card" key={highlight.title}>
                <p className="card-kicker">{highlight.kicker}</p>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section section-accent">
        <div className="content-grid split-grid">
          <div>
            <p className="eyebrow">Explore the gym</p>
            <h2>Everything you asked for, all in one place.</h2>
            <p className="lede compact">
              Learn about our coaching team, check class times, browse merch,
              and reach out when you are ready to step through the ropes.
            </p>
          </div>
          <div className="link-card-grid">
            {navLinks
              .filter((link) => link.href !== "/")
              .map((link) => (
                <Link key={link.href} href={link.href} className="link-card">
                  <span>{link.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="content-grid split-grid">
          <div>
            <p className="eyebrow">Top sellers</p>
            <h2>Rep the gym on the street and in training.</h2>
          </div>
          <div className="card-grid compact-grid">
            {products.slice(0, 3).map((product) => (
              <article className="card" key={product.name}>
                <p className="card-kicker">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <strong className="price-tag">{product.price}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
