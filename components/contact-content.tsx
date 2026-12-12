import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ConsultingNav } from "@/components/consulting-nav";
import { SITE } from "@/lib/site";

export function ContactContent({
  consulting = false,
}: {
  consulting?: boolean;
}) {
  return (
    <>
      <PageIntro
        label={consulting ? SITE.company : "Get in touch"}
        title={
          consulting ? "Let’s talk about your growth." : "Say hello."
        }
      >
        {consulting
          ? "Tell me about your product, where people drop off, and where you could use help."
          : "Have a question about HelloPorch, Uncloud, Ask Linc, or an idea you’d like to share? Send me a note."}
      </PageIntro>
      {consulting && <ConsultingNav current="/contact" />}
      <section className="wrap content-section contact-grid">
        <div>
          <a className="contact-email" href={`mailto:${SITE.email}`}>
            {SITE.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p>
            {consulting
              ? "Tell me what you need help with and when. If you have a budget in mind, that’s useful too."
              : "Questions, ideas, or just a hello are all welcome."}
          </p>
        </div>
        <div>
          <h2>Rather talk?</h2>
          <p>Use my calendar to find a time for a 30-minute call.</p>
          <a href={SITE.calendly} className="action-link">
            Find a time <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
