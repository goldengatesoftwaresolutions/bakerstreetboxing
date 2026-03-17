import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the gym"
        title="Built for better boxing, not just better sweat."
        description="Baker Street Boxing blends technical coaching, intelligent conditioning, and a no-ego training floor so every member can grow with confidence."
      />

      <section className="page-section">
        <div className="content-grid page-copy-grid">
          <div className="page-copy">
            <h2>Our story</h2>
            <p>
              We opened Baker Street Boxing to give London boxers a place that
              feels serious, welcoming, and grounded in the fundamentals. That
              means honest coaching, clean technique, and classes that challenge
              you without throwing you into the deep end.
            </p>
            <p>
              Some members come to learn real boxing. Others come to move,
              de-stress, and build consistency. We coach both with the same
              respect: clear instruction, attention to detail, and enough
              intensity to leave proud of the work you put in.
            </p>
          </div>

          <aside className="card">
            <p className="card-kicker">What matters here</p>
            <ul className="detail-list">
              <li>
                <strong>Technique first:</strong> footwork, guard, timing, and
                balance are part of every class.
              </li>
              <li>
                <strong>Welcoming culture:</strong> beginners train beside
                experienced members without feeling out of place.
              </li>
              <li>
                <strong>Progress you can feel:</strong> smarter rounds, sharper
                movement, and more confidence week after week.
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
