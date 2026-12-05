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
    "Ethan Teng: founder and builder of HelloPorch, Uncloud, and Ask Linc; Engineering Lead / Founding Engineer at Navi Nurses; and the person behind Ethan Teng Consulting LLC.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About me" title="A builder with a product background.">
        I connect the product decisions, the engineering work, and the business
        behind them.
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
          <h2>I like being close to the work.</h2>
          <p>
            I’m Ethan. I design, build, and run HelloPorch, Uncloud, and Ask Linc.
            I stay close to the product decisions and the code, and keep owning
            the work after it ships.
          </p>
          <p>
            I started HelloPorch because my mom couldn’t reliably use her phone
            anymore. It’s an app that pairs a family’s tablet with a familiar
            big-button phone, so calling someone doesn’t mean navigating a touchscreen.
          </p>
          <p>
            Uncloud brings household files, passwords, and email onto a Mac people
            already own. Ask Linc turns financial questions into plans, with a
            calculation engine doing the math and AI explaining the results.
          </p>
          <p>
            At Navi Nurses, I’m the Engineering Lead / Founding Engineer. I own
            the platform behind nursing and caregiving at home, from APIs and
            mobile apps to infrastructure, releases, and production reliability.
          </p>
          <p>
            My work spans the full stack: product decisions, APIs, web and
            mobile applications, infrastructure, and production. I use AI agents
            as part of the delivery workflow and take responsibility for the
            result.
          </p>
          <p>
            I run {SITE.company}, working directly with founders and teams on
            product development, engineering, and growth. I bring the same
            hands-on approach to client work that I use in my own products.
          </p>
          <p>
            Earlier, I led product and growth work at meez, Postman, Recurly,
            and Braintree/PayPal. That experience still shapes how I build:
            understand what people need, make the path to value clearer, and
            measure whether the product is working.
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
            <strong>Currently</strong>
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
            <h2>The experience I bring with me.</h2>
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
