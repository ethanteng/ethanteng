import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/experience";

export function WorkShowcase() {
  return (
    <section id="work" className="studio-products" aria-labelledby="work-heading">
      <h2 id="work-heading" className="sr-only">Products I build and run</h2>
      {PRODUCTS.map((project) => (
        <article
          key={project.id}
          id={project.id}
          className="studio-product"
          data-reveal
        >
          <div className="studio-product-heading">
            <h3>{project.company}</h3>
            <span className="studio-product-status">{project.status}</span>
          </div>
          <div className="studio-product-body">
            <div>
              <p className="studio-product-summary">{project.summary}</p>
              <p className="studio-product-description">{project.cardDescription}</p>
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
              sizes="(max-width: 600px) calc(100vw - 5.5rem), 160px"
              className="studio-product-preview"
            />
          </div>
        </article>
      ))}
    </section>
  );
}
