// Typed access to lib/resume.json, the single source for the /resume page and
// the PDF from /api/generate-resume. Edit copy in the JSON, not here.
import data from "./resume.json";

export type Product = {
  name: string;
  url: string;
  domain: string;
  description: string;
  pdfDescription?: string;
};

export type Role = {
  company: string;
  title: string;
  dates: string;
  context: string;
  bullets?: string[];
  products?: Product[];
  clients?: string[];
  pdf?: { context?: string; bullets?: string[] };
};

export type SkillGroup = {
  group: string;
  items: string[];
  accentItem?: string;
  pdfText: string;
};

export type Resume = {
  person: {
    name: string;
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    intro: string;
    pdf: { tagline: string; intro: string };
    contact: {
      email: string;
      phone: string;
      phoneHref: string;
      website: string;
      websiteHref: string;
      linkedin: string;
      linkedinHref: string;
      location: string;
    };
  };
  highlights: { value: string; label: string; pdfLabel: string }[];
  experience: { now: Role[]; before: Role[]; earlier: string };
  skills: SkillGroup[];
  education: { school: string; detail: string; pdfDetail?: string }[];
  languages: { name: string; level: string }[];
  featured: { label: string; title: string; source: string; url: string };
};

export const RESUME = data as Resume;

// "**x**" marks a highlighted metric. Returns alternating plain/highlighted runs.
export function splitHighlights(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**")
        ? { text: part.slice(2, -2), highlight: true }
        : { text: part, highlight: false },
    );
}

// The PDF uses shorter strings where a role provides them.
export const pdfContext = (role: Role) => role.pdf?.context ?? role.context;
export const pdfBullets = (role: Role) => role.pdf?.bullets ?? role.bullets ?? [];
