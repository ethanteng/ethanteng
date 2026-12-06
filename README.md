[Ethan Teng — Founder & Engineer](https://ethanteng.com)

Personal and business website for Ethan Teng: founder and builder of HelloPorch, Uncloud, and Ask Linc, Engineering Lead / Founding Engineer at Navi Nurses, and the person behind Ethan Teng Consulting LLC. The default homepage is personal: a personal introduction and illustration, followed by HelloPorch, Uncloud, and Ask Linc, followed by Navi Nurses and career background. A persistent Personal / Consulting switch opens the dedicated business side.

## Development

The existing stack is Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, and Vercel Analytics. Use Node.js 20.9+ and npm with the checked-in lockfile.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production:

```sh
npm run build
npm start
```

Validation:

```sh
npx tsc --noEmit
npm run lint
npm run build
```

## Content and design

- `lib/experience.ts`: current roles, career history, and working principles. Shared by the homepage, about page, web resume, and PDF resume. Current roles intentionally have no inferred start dates.
- `lib/site.ts`: business identity, contact links, original services and prices, add-ons, historical case studies, and selected collaborations.
- `lib/site-mode.ts`: URL-based mode selection, each mode’s home, and its primary navigation. No saved browser preference overrides the personal landing page.
- `app/globals.css`: responsive layout, color tokens, typography, focus states, reduced motion, and print styles.
- `components/work-showcase.tsx`: HelloPorch’s story and website capture, followed by Uncloud and Ask Linc. Shared messaging and image paths come from `PRODUCTS` in `lib/experience.ts`. `NAVI_NURSES` is a separate engineering role; `CURRENT_WORK` combines them for About and both resumes. Product cards focus on what each product does, without status or pricing badges.
- `public/work/*-studio.jpg`: fresh public homepage captures from HelloPorch, Uncloud, and Ask Linc on December 5, 2026. These show public websites, not private application screens. Refresh the screenshots and descriptions when the products change.
- `components/github-activity.tsx`: GitHub contributions, now on About below the personal story. Loading this server component is isolated with Suspense; it is no longer on the homepage.
- `components/navbar.tsx`: an always-visible Personal / Consulting segmented switch and navigation for the active mode.
- `components/consulting-nav.tsx`: navigation between services, case studies, collaborations, and approach.
- `components/contact-content.tsx`: shared personal and consulting contact layout, with separate URLs and copy.
- `components/price-card.tsx`: server-rendered offer details, without repeated calls to action.
- `components/scroll-reveals.tsx`: one-time scroll reveals for off-screen work and career content. The server-rendered page stays visible without JavaScript; reduced-motion preferences and printing show everything without animation.
- `app/layout.tsx`: site metadata, illustrated portrait for sharing, navigation, footer, and analytics.
- `components/resume-pdf.tsx`: two-page resume, served by `/api/generate-resume`.

The homepage opens with “Hi, I’m Ethan. I build software.” beside the supplied illustration. HelloPorch leads with the story about Ethan’s mom. Uncloud and Ask Linc follow with simple descriptions and larger website screenshots. Navi Nurses has a short introduction, with the stack and AI workflow in an optional details section. Career results live on About and the resume rather than in a homepage metrics grid.

The site uses warm ivory, muted green, and system serif headings. The light palette is consistent across device preferences; there is no theme toggle or theme JavaScript. The supplied illustration appears on Home, About, and in sharing metadata. Per-product repository links and GitHub activity remain on About.

Copy across the personal and consulting pages uses plain language. Service names are “Product & growth review,” “Ongoing product & growth help,” and “Part-time Head of Growth”; original prices, hours, and deliverables are retained. Historical metrics and role titles are unchanged. Technical terms remain where they help describe the work.

Personal navigation retains Work, About, Astrophotography, and Contact. The Personal / Consulting switch uses regular links, preserving mode through Back, refresh, direct visits, and no-JavaScript browsing. No runtime dependencies or environment variables were added. Contact uses direct email and the existing Calendly booking link.

## Routes

- `/`: personal landing page with HelloPorch first, current work, and earlier career highlights
- `/about`: background, current roles, repository links, illustration, and GitHub activity
- `/approach`: how Ethan builds software, checks AI work, and maintains it after launch
- `/resume`: current and previous experience, plus PDF download
- `/results`: retained historical case studies with expandable detail
- `/contact`: personal inquiries by email or scheduling
- `/services/contact`: consulting inquiries, retaining consulting navigation
- `/clients`: retained collaboration examples
- `/services`: consulting mode landing page for Ethan Teng Consulting LLC; full pricing and deliverables, hourly advice, custom projects, add-ons, and engagement process
- `/legal/privacy`: existing privacy policy
- `/services/privacy`: the same policy in the consulting shell, with `/legal/privacy` as its canonical URL

Deployment remains on the repository’s existing Vercel setup. The redesign does not change hosting configuration.

## Project messaging sources

Product messaging was checked against the **live browser pages** on December 5, 2026; search-engine copies of these sites were older:

- [HelloPorch](https://helloporch.store/) and [the founder story](https://helloporch.store/story): video calling for people who struggle with phones, including people with dementia, Parkinson’s, or limited dexterity. The app connects an existing compatible tablet to a big-button phone; pressing a loved one’s photo starts a video call. Ethan started it because his mom could no longer reliably use her phone.
- [Uncloud](https://www.uncloud.life/): files, passwords, and a copy of household email on the user’s own hardware. It replaces cloud storage and password subscriptions, runs on an existing Mac without server setup, and provides private accounts and access from other devices.
- [Ask Linc](https://asklinc.com/) and [About](https://asklinc.com/about): start with a financial question, connect accounts, and explore a plan based on those finances. Examples include retirement, buying a home, and taking time off. Users can compare options and inspect the numbers and assumptions. A calculation engine runs the numbers; AI explains the result.
- Navi Nurses’ nursing/caregiving description, engineering role, stack, and production ownership are retained from the existing repository and supplied role details.

The public sites establish product messaging. Founder roles and technical ownership come from Ethan’s supplied background and the existing resume. No start dates, adoption metrics, clinical outcomes, or unverified launch claims were inferred.
