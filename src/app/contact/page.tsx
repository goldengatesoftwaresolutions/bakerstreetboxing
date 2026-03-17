import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get in touch"
        title="Come see the space, ask questions, and book your first class."
        description="Whether you are brand new to boxing or ready for more focused training, we would love to help you find the right starting point."
      />

      <section className="page-section">
        <div className="content-grid contact-grid">
          <article className="contact-card">
            <p className="card-kicker">Reach us</p>
            <h2>Let’s get you on the schedule.</h2>
            <p>
              Email is the fastest way to reserve a trial class, but you can
              also call during front-desk hours if you want help choosing the
              best session.
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:hello@bakerstreetboxing.com">
                hello@bakerstreetboxing.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+14153858623">+1 (415) 385-8623</a>
            </p>
          </article>

          <article className="contact-card">
            <p className="card-kicker">Visit us</p>
            <h2>Baker Street Boxing</h2>
            <p>
              128 Baker Street
              <br />
              London, NW1 6XE
            </p>
            <p>
              <strong>Front desk:</strong>
              <br />
              Monday-Friday, 9am-8pm
              <br />
              Saturday, 9am-2pm
            </p>
            <p>
              <strong>Best first class:</strong>
              <br />
              Monday or Thursday evening beginner sessions
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
