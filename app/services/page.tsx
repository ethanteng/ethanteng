import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ConsultingNav } from "@/components/consulting-nav";
import { PriceCard } from "@/components/price-card";
import { ADHOC, ADDONS, OFFERS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consulting — Services & Pricing",
  description:
    "Work with Ethan Teng on software, signup, pricing, and growth. $3,000 reviews, $10,000/month ongoing help, part-time leadership, and $250/hour advice.",
  openGraph: {
    title: "Ethan Teng Consulting LLC — Services & Pricing",
    description:
      "Help building software, improving your product, and understanding how people use it. Work directly with Ethan.",
    url: "/services",
    images: ["/ethan-illustration.png"],
  },
  twitter: {
    card: "summary",
    title: "Ethan Teng Consulting LLC — Services & Pricing",
    description:
      "Help building software, improving your product, and understanding how people use it. Work directly with Ethan.",
    images: ["/ethan-illustration.png"],
  },
};

const areas = [
  {
    title: "Build software",
    text: "I can help work out what to build, write the code, and get it running. That includes web and mobile apps, APIs, and servers.",
  },
  {
    title: "Help people get started",
    text: "If people sign up but don’t stick around, I can help figure out why. We can improve setup, pricing, customer emails, and the product itself.",
  },
  {
    title: "Make sense of the numbers",
    text: "I can set up tracking, build dashboards, and help your team decide what to try next. I can also coach or lead the people doing that work.",
  },
];
const steps = [
  {
    title: "Understand the problem",
    text: "We talk about what’s happening, look at the product, and decide where I can help.",
  },
  {
    title: "Agree on the work",
    text: "We write down what I’ll do, when it’ll be done, and what it will cost before starting.",
  },
  {
    title: "Get to work",
    text: "I work directly with your team, share what’s changing, and check whether it’s helping.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro label={SITE.company} title="Let’s work on your product.">
        I can help you build software, make it easier to use, or figure out
        why people aren’t sticking around. You’ll work directly with me.
      </PageIntro>
      <ConsultingNav current="/services" />
      <section
        className="wrap content-section"
        aria-labelledby="services-heading"
      >
        <div className="section-heading">
          <h2 id="services-heading">Where I can help</h2>
        </div>
        <div className="service-areas">
          {areas.map((area) => (
            <article key={area.title} data-reveal>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        id="pricing"
        className="pricing-section"
        aria-labelledby="pricing-heading"
      >
        <div className="wrap">
          <div className="section-heading">
            <h2 id="pricing-heading">Services &amp; pricing</h2>
          </div>
          <p className="section-description">
            A one-time review, ongoing help, or a part-time role on your team.
          </p>
          <div className="pricing-grid">
            {OFFERS.map((offer) => (
              <PriceCard key={offer.id} {...offer} />
            ))}
          </div>
          <div className="additional-services">
            <article data-reveal>
              <h3>Help by the hour</h3>
              <p className="additional-price">{ADHOC.rate}</p>
              <p>{ADHOC.note}.</p>
            </article>
            <article data-reveal>
              <h3>Product &amp; engineering projects</h3>
              <p className="additional-price">Priced for the project</p>
              <p>
                Planning and building web or mobile apps, APIs, and the
                systems behind them. We’ll agree on the work and fee first.
              </p>
            </article>
          </div>
          <div className="addons" data-reveal>
            <h3>Other things I can help with</h3>
            <p>We can include these in a project:</p>
            <ul>
              {ADDONS.map((addon) => (
                <li key={addon}>{addon}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section
        className="wrap content-section"
        aria-labelledby="process-heading"
      >
        <div className="section-heading">
          <h2 id="process-heading">What working together looks like</h2>
        </div>
        <div className="service-areas process-steps">
          {steps.map((step, index) => (
            <article key={step.title} data-reveal>
              <span className="step-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <div className="consulting-contact">
          <div>
            <h2>Tell me what you’re working on.</h2>
            <p>
              Send me a little about the project and where you’re stuck.
            </p>
          </div>
          <Link href="/services/contact" className="action-link">
            Discuss a project <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
