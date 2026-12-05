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
      <PageIntro label="About me" title="A little more about me.">
        I’m a software engineer and founder. I like working on the idea
        and writing the code.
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
          <h2>Why I’m building these.</h2>
          <p>
            I started HelloPorch because my mom couldn’t reliably use her phone
            anymore. It’s an app that pairs a family’s tablet with a familiar
            big-button phone, so calling someone doesn’t mean navigating a touchscreen.
          </p>
          <p>
            I also built Uncloud, which keeps a household’s files, passwords,
            and email on their own Mac. And Ask Linc, where people can ask
            questions about their money and try out different plans. A calculation
            engine does the math; AI explains what the numbers mean.
          </p>
          <p>
            At Navi Nurses, I’m the Engineering Lead / Founding Engineer. I build
            and maintain the software the team uses to arrange care at home:
            the web and mobile apps, APIs, chat, and servers.
          </p>
          <p>
            I use AI agents to help write and test code. I decide how the
            systems fit together, review the work, and check each update before
            it goes out. I’m also the person responsible for keeping it running.
          </p>
          <p>
            Through {SITE.company}, I help other founders and teams build
            software, improve their products, and understand how people use them.
          </p>
          <p>
            Earlier, I led product and growth work at meez, Postman, Recurly,
            and Braintree/PayPal. I studied computer science at Stanford.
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
