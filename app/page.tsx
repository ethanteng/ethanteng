import { ArrowUpRight } from "lucide-react";
import { WorkShowcase } from "@/components/work-showcase";
import { CAREER, NAVI_NURSES } from "@/lib/experience";

export default function HomePage() {
  return (
    <>
      <div className="wrap studio-intro">
        <section className="studio-hero" aria-labelledby="hero-heading">
          <p className="eyebrow subtle">Founder &amp; engineer</p>
          <h1 id="hero-heading">
            Three products.<br /><span>One builder.</span>
          </h1>
          <p className="studio-introduction">
            I’m Ethan. I design, build, and run HelloPorch, Uncloud, and Ask Linc.
          </p>
          <div className="studio-ownership">
            <p>Product decisions → working software</p>
            <p>Architecture → production</p>
          </div>
        </section>
        <WorkShowcase />
      </div>
      <section
        id="navi-nurses"
        className="wrap studio-leadership"
        aria-labelledby="navi-heading"
        data-reveal
      >
        <div>
          <p className="eyebrow subtle">Engineering leadership</p>
          <h2 id="navi-heading">{NAVI_NURSES.company}</h2>
          <p className="studio-leadership-role">{NAVI_NURSES.role}</p>
        </div>
        <div>
          <p>{NAVI_NURSES.contribution}</p>
          <p className="studio-stack">
            .NET / XAF · React · React Native · Chat · Azure · CI/CD
          </p>
          <a href={NAVI_NURSES.url} className="text-link">
            navinurses.com <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="wrap studio-career" aria-labelledby="career-heading">
        <h2 id="career-heading" className="eyebrow subtle">Before the products</h2>
        <div className="career-grid">
          {CAREER.map((job, index) => (
            <article key={job.company} className="career-item" data-reveal data-reveal-delay={index}>
              <h3>{job.company}</h3>
              <p className="career-role">{job.role}</p>
              <strong className="career-result">{job.result}</strong>
              <p>{job.resultLabel}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
