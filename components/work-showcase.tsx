import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/experience";

export function WorkShowcase() {
  return (
    <section id="work" className="wrap home-work" aria-labelledby="work-heading">
      <h2 id="work-heading">What I’m working on</h2>
      <div className="home-projects">
        {PRODUCTS.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className={`home-project${index === 0 ? " home-project-featured" : ""}`}
            data-reveal
          >
            <div className="home-project-copy">
              <div className="home-project-heading">
                <h3>{project.company}</h3>
                {project.status && <span>{project.status}</span>}
              </div>
              <p className="home-project-summary">{project.summary}</p>
              <p className="home-project-description">{project.cardDescription}</p>
              <a href={project.url} className="text-link">
                {new URL(project.url).hostname.replace(/^www\./, "")}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <Image
              src={project.preview}
              alt={`${project.company} website homepage`}
              width={1280}
              height={720}
              sizes="(max-width: 700px) calc(100vw - 5.5rem), (max-width: 1160px) 44vw, 510px"
                className="home-project-preview"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
