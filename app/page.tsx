import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ADHOC, CLIENTS, OFFERS, SITE } from "@/lib/site";

const symptoms = [
  "Free users aren’t converting to paid",
  "Setup takes weeks, not hours",
  "Every deal still needs a sales call",
  "Nobody trusts the product data",
];

const quickPrices = [
  { name: "Growth review", detail: "2 weeks, fixed scope", price: "$3,000" },
  { name: "Ongoing growth help", detail: "~20 hrs/week", price: "$10k/mo" },
  { name: "Part-time Head of Growth", detail: "Post–Series A", price: "Custom" },
  { name: "Advice & second opinions", detail: "Small projects, coaching", price: ADHOC.rate.replace("hour", "hr") },
];

const proof = [
  { metric: "$0→$1M+", company: "meez", text: "Self-serve ARR in under two years at", tail: ", with setup cut from 30 days to under one." },
  { metric: "$100M+", company: "Postman", text: "Self-serve ARR at", tail: ", with +50% product-led revenue year over year." },
  { metric: "3×", company: "Recurly", text: "Activation at", tail: ", plus 1.5× ARPU from pricing tests." },
  { metric: "6 mo", company: "Braintree / PayPal", text: "To profitability for ACH at", tail: "." },
];

const steps = [
  { title: "Understand the problem", text: "We talk, look at the product, and decide where I can help." },
  { title: "Agree on the work", text: "Scope, timing, and cost in writing before we start." },
  { title: "Get to work", text: "I work with your team directly and show you what’s moving." },
];

const offerPrices: Record<string, { price: string; unit?: string }> = {
  audit: { price: "$3,000" },
  buildout: { price: "$10,000", unit: " / month" },
  fractional: { price: "Custom" },
};

export default function HomePage() {
  return (
    <>
      <section className="wrap hc-hero" aria-labelledby="hero-heading">
        <div>
          <h1 id="hero-heading">
            People sign up.<br />
            Then they leave.<br />
            <span>I fix that.</span>
          </h1>
          <p className="hc-lede">
            Growth consulting for self-serve software: onboarding, activation,
            lifecycle email, pricing, and the tracking to prove what worked.
            Former VP Growth at meez and growth lead at Postman and Recurly.
          </p>
          <p className="hc-symptoms-label">Sound familiar?</p>
          <ul className="hc-symptoms">
            {symptoms.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <aside className="hc-price-card" aria-labelledby="quick-pricing">
          <h2 id="quick-pricing">Start small or go all in</h2>
          {quickPrices.map((row) => (
            <div key={row.name} className="hc-price-row">
              <span>
                {row.name}
                <small>{row.detail}</small>
              </span>
              <strong>{row.price}</strong>
            </div>
          ))}
          <a href={SITE.calendly} className="hc-button">
            Book a free 30-minute call
          </a>
        </aside>
      </section>

      <section className="hc-clients" aria-labelledby="clients-label">
        <div className="wrap">
          <p id="clients-label">Trusted by</p>
          {CLIENTS.map((client) => (
            <span key={client}>{client}</span>
          ))}
        </div>
      </section>

      <section id="pricing" className="wrap hc-section" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading" className="hc-title">What you get</h2>
        <div className="hc-grid">
          {OFFERS.map((offer) => {
            const featured = offer.id === "buildout";
            const price = offerPrices[offer.id] ?? { price: offer.price };
            return (
              <article
                key={offer.id}
                className={featured ? "hc-offer hc-offer-featured" : "hc-offer"}
              >
                {featured && <p className="hc-badge">Most popular</p>}
                <h3>{offer.title}</h3>
                <p className="hc-price">
                  {price.price}
                  {price.unit && <span>{price.unit}</span>}
                </p>
                <ul>
                  {offer.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="hc-note">
          Need a second opinion or a small project? I also work hourly at{" "}
          {ADHOC.rate}. <Link href="/services">Full services &amp; pricing</Link>
        </p>
      </section>

      <section id="results" className="wrap hc-section" aria-labelledby="results-heading">
        <h2 id="results-heading" className="hc-title">I’ve done this in-house</h2>
        <p className="hc-intro">Before consulting, I ran growth at these companies.</p>
        <div className="hc-grid">
          {proof.map((item) => (
            <div key={item.company} className="hc-stat">
              <p>{item.metric}</p>
              <p>
                {item.text} <strong>{item.company}</strong>
                {item.tail}
              </p>
            </div>
          ))}
        </div>
        <Link href="/results" className="hc-more">
          Read the case studies <ArrowRight aria-hidden="true" size={18} className="ml-2 mt-1" />
        </Link>
      </section>

      <section id="how" className="hc-how" aria-labelledby="how-heading">
        <div className="wrap hc-section">
          <h2 id="how-heading" className="hc-title">Three steps, no surprises</h2>
          <ol className="hc-grid">
            {steps.map((step, index) => (
              <li key={step.title} className="hc-step">
                <p className="hc-step-number" aria-hidden="true">{index + 1}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap hc-cta" aria-labelledby="cta-heading">
        <h2 id="cta-heading">Let’s find out where your users drop off.</h2>
        <p>Free 30-minute call. You’ll leave with at least one thing to try.</p>
        <a href={SITE.calendly} className="hc-button">Book a call</a>
      </section>
    </>
  );
}
