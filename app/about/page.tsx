import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { CURRENT_WORK, CAREER } from "@/lib/experience";
import { GitHubActivity } from "@/components/github-activity";
import { BrandLinks } from "@/components/brand-icons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Ethan Teng went from product and growth work to building HelloPorch, Uncloud, and Ask Linc, alongside leading engineering at Navi Nurses.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About me" title="A little more about me.">
        I’ve worked across product, growth, and engineering. These days, I’m
        building my own products and leading engineering at Navi Nurses.
      </PageIntro>
      <section className="wrap content-section about-grid">
        <div>
          <Image
            src="/ethan-illustration.png"
            alt="Illustrated portrait of Ethan Teng"
            width={1086}
            height={1448}
            sizes="(max-width: 700px) 384px, 350px"
            className="about-photo"
            priority
          />
          <div className="about-note">
            <strong>B.S. in Computer Science</strong>
            <span>Stanford University</span>
          </div>
        </div>
        <div className="about-copy">
          <h2>How I got here.</h2>
          <p>
            I studied computer science at Stanford and went on to work in
            product and growth at meez, Postman, Recurly, and Braintree/PayPal.
            Much of that work was about how people found a product, got started
            with it, and decided whether to keep using it.
          </p>
          <p>
            HelloPorch started with my mom. Using her phone had become
            difficult, and we couldn’t always reach her. I’m building it so she
            can press a family member’s photo on a familiar big-button phone
            and start a video call on the tablet beside her.
          </p>
          <p>
            I’m also building Uncloud and Ask Linc. With Uncloud, I’m working
            on making it easy for a household to keep files, passwords, and
            email on a computer at home, while still using them from other
            devices. Ask Linc helps people think through decisions like buying
            a home or retiring sooner, with a plan based on their own finances.
          </p>
          <p>
            Alongside those projects, I lead engineering at Navi Nurses. I work
            on the web and mobile apps the team uses to arrange care at home,
            as well as the systems behind them. I’m responsible for keeping it
            all running, too.
          </p>
          <p>
            AI agents are part of my day-to-day work. I use them to help write
            and test code. I review what comes back and decide what’s ready to
            release. I make the architecture decisions and look after the
            software once it’s live.
          </p>
          <p>
            Through {SITE.company}, I also work with other founders and teams.
            Sometimes that means building software; sometimes it means working
            out why people are getting stuck in a product and what to change.
          </p>
          <div className="link-row">
            <Link href="/services" className="text-link">
              Consulting services <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/results" className="text-link">
              Earlier work &amp; results <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="about-note">
            <strong>Where I’m working now</strong>
            {CURRENT_WORK.map((work) => (
              <div className="about-current-work" key={work.id}>
                <div>
                  <strong>{work.company}</strong>
                  <span>{work.role}</span>
                </div>
                {work.social && (
                  <BrandLinks links={work.social} owner={work.company} className="brand-links" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="wrap activity-section">
        <Suspense fallback={null}><GitHubActivity /></Suspense>
      </div>
      <section className="career-section">
        <div className="wrap">
          <div className="section-heading">
            <h2>Earlier work</h2>
          </div>
          <div className="career-grid">
            {CAREER.map((job) => (
              <article className="career-item" key={job.company}>
                <h3>{job.company}</h3>
                <p className="career-role">{job.role}</p>
                <strong className="career-result">{job.result}</strong>
                <p>{job.resultLabel}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
