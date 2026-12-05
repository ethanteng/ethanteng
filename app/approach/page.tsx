import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ConsultingNav } from "@/components/consulting-nav";
import { BUILD_PRINCIPLES } from "@/lib/experience";

export const metadata: Metadata = {
  title: "How I work",
  description:
    "How Ethan Teng builds software, works with AI agents, and keeps things running after launch.",
};

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        label="How I work"
        title="From the first idea to the next update."
      >
        I help decide what to build, write the code, and look after it once
        people are using it. Here’s how I approach the work.
      </PageIntro>
      <ConsultingNav current="/approach" />
      <section
        className="wrap content-section detail-list"
        aria-label="Working principles"
      >
        {BUILD_PRINCIPLES.map((item, index) => (
          <article key={item.title} className="detail-row">
            <div>
              <p className="eyebrow">0{index + 1}</p>
              <h2>{item.title}</h2>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
      <section className="career-section">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow subtle">At Navi Nurses</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight">
              Keeping the whole thing running.
            </h2>
          </div>
          <div className="about-copy">
            <p>
              An update might involve .NET / XAF APIs, the React website,
              React Native mobile apps, chat, or Azure servers. I work across
              those systems and manage how updates get released.
            </p>
            <p>
              AI agents help me write and test code. I decide how the software
              should be put together, review the changes, and check that they
              work before people start using them.
            </p>
            <p>
              I also maintain the automated build and release process (CI/CD)
              and fix problems when they come up.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
