import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WorkShowcase } from "@/components/work-showcase";
import { NAVI_NURSES } from "@/lib/experience";

export default function HomePage() {
  return (
    <>
      <section className="wrap home-intro" aria-labelledby="hero-heading">
        <div className="home-greeting">
          <h1 id="hero-heading">
            Hi, I’m Ethan.<br />
            <em>I build software.</em>
          </h1>
          <p className="home-introduction">
            I’m the founder of HelloPorch, Uncloud, and Ask Linc.
            I also lead engineering at Navi Nurses.
          </p>
        </div>
        <Image
          src="/ethan-illustration.png"
          alt="Illustration of Ethan"
          width={1086}
          height={1448}
          sizes="(max-width: 600px) 88px, (max-width: 900px) 176px, 240px"
          className="home-portrait"
          priority
        />
      </section>
      <WorkShowcase />
      <section
        id="navi-nurses"
        className="wrap home-navi"
        aria-labelledby="navi-heading"
        data-reveal
      >
        <div>
          <p className="eyebrow subtle">Alongside my own projects</p>
          <h2 id="navi-heading">{NAVI_NURSES.company}</h2>
          <p className="home-role">{NAVI_NURSES.role}</p>
        </div>
        <div>
          <p>{NAVI_NURSES.contribution}</p>
          <details className="home-technical">
            <summary>The technical details</summary>
            <p>
              .NET / XAF APIs, React, React Native, chat, Azure, and CI/CD.
              I use AI agents to help write and test code, and I’m responsible
              for the architecture, review, releases, and keeping it all running.
            </p>
          </details>
          <a href={NAVI_NURSES.url} className="text-link">
            navinurses.com <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="wrap home-earlier" aria-labelledby="career-heading" data-reveal>
        <h2 id="career-heading">Before this</h2>
        <p>
          I worked on product and growth at meez, Postman, Recurly,
          and Braintree/PayPal.
        </p>
      </section>
    </>
  );
}
