import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { RESUME, splitHighlights, type Role } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Ethan Teng’s resume: engineering, product, and growth. Engineering Lead at Navi Nurses, founder of Baud Studios and Ethan Teng Consulting, and former VP Growth at meez.",
};

const { person, highlights, experience, skills, education, languages, featured } =
  RESUME;
const { contact } = person;

function Rich({ text }: { text: string }) {
  return (
    <>
      {splitHighlights(text).map((part, i) =>
        part.highlight ? (
          <strong key={i} className="font-semibold text-primary">
            {part.text}
          </strong>
        ) : (
          part.text
        ),
      )}
    </>
  );
}

function RoleEntry({ role }: { role: Role }) {
  return (
    <article className="rs-role">
      <div className="rs-role-header">
        <h3>
          {role.company} <span>· {role.title}</span>
        </h3>
        <p className="rs-dates">{role.dates}</p>
      </div>
      <p className="rs-context">{role.context}</p>
      {role.products && (
        <div className="rs-products">
          {role.products.map((product) => (
            <a key={product.name} href={product.url} className="rs-product">
              <span className="rs-product-name">{product.name}</span>
              <span className="rs-product-domain">
                {product.domain} <ArrowUpRight aria-hidden="true" />
              </span>
              <span className="rs-product-description">
                {product.description}
              </span>
            </a>
          ))}
        </div>
      )}
      {role.bullets && (
        <ul className="rs-bullets">
          {role.bullets.map((bullet) => (
            <li key={bullet}>
              <Rich text={bullet} />
            </li>
          ))}
        </ul>
      )}
      {role.clients && (
        <p className="rs-clients">
          <span>Clients:</span> {role.clients.join(", ")}
        </p>
      )}
    </article>
  );
}

export default function ResumePage() {
  return (
    <>
      <section className="wrap rs-hero">
        <div className="rs-hero-copy">
          <p className="eyebrow text-primary">{person.eyebrow}</p>
          <h1>{person.name}</h1>
          <p className="rs-headline">
            {person.headline}{" "}
            <span className="text-primary">{person.headlineAccent}</span>
          </p>
          <p className="rs-intro">{person.intro}</p>
        </div>
        <aside aria-label="Contact" className="rs-contact">
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={contact.linkedinHref}>
                  {contact.linkedin.replace("linkedin.com/", "")}
                </a>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{contact.location}</dd>
            </div>
          </dl>
          <a
            className="action-link w-full"
            href="/api/generate-resume"
            download="Ethan_Teng_Resume.pdf"
          >
            Download PDF <Download aria-hidden="true" />
          </a>
        </aside>
      </section>

      <section aria-label="Highlights" className="rs-highlights">
        <div className="wrap">
          {highlights.map((item) => (
            <div key={item.value}>
              <p className="rs-stat-value">{item.value}</p>
              <p className="rs-stat-label">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap rs-main">
        <div className="rs-experience">
          <h2>Now</h2>
          {experience.now.map((role) => (
            <RoleEntry key={role.company} role={role} />
          ))}
          <h2 className="rs-before">Before</h2>
          {experience.before.map((role) => (
            <RoleEntry key={role.company} role={role} />
          ))}
          <p className="rs-earlier">
            <span>Earlier:</span> {experience.earlier}
          </p>
        </div>

        <aside aria-label="Skills and education" className="rs-aside">
          <section>
            <h2>Skills</h2>
            {skills.map((group) => (
              <div key={group.group} className="rs-skill-group">
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={item === group.accentItem ? "rs-chip-accent" : undefined}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className="rs-aside-block">
            <h2>Education</h2>
            {education.map((item) => (
              <div key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </section>
          <section className="rs-aside-block">
            <h2>Languages</h2>
            <ul className="rs-languages">
              {languages.map((language) => (
                <li key={language.name}>
                  {language.name} <span>({language.level})</span>
                </li>
              ))}
            </ul>
          </section>
          <a href={featured.url} className="rs-featured">
            <span className="rs-featured-label">{featured.label}</span>
            <span className="rs-featured-title">{featured.title}</span>
            <span className="rs-featured-source">
              {featured.source} <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </aside>
      </div>
    </>
  );
}
