import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { schedule } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Schedule",
};

export default function SchedulePage() {
  return (
    <>
      <PageIntro
        eyebrow="Weekly classes"
        title="Find the right session for your pace and goals."
        description="Early-morning movement, beginner-friendly boxing, youth sessions, and conditioning blocks give members plenty of ways to stay consistent."
      />

      <section className="page-section">
        <div className="content-grid schedule-wrapper">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Class</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((item) => (
                <tr key={`${item.day}-${item.time}-${item.className}`}>
                  <td data-label="Day">{item.day}</td>
                  <td data-label="Time">{item.time}</td>
                  <td data-label="Class">{item.className}</td>
                  <td data-label="Level">{item.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
