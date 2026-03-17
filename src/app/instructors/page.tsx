import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { instructors } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Instructors",
};

export default function InstructorsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Meet the team"
        title="Coaches who care about the details."
        description="Our instructors combine ring experience with calm, practical coaching that helps every member move better and train smarter."
      />

      <section className="page-section">
        <div className="content-grid card-grid">
          {instructors.map((coach) => (
            <article className="card instructor-card" key={coach.name}>
              <p className="card-kicker">{coach.role}</p>
              <h3>{coach.name}</h3>
              <p>{coach.bio}</p>
              <ul className="pill-list">
                {coach.specialties.map((specialty) => (
                  <li key={specialty}>{specialty}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
