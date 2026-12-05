[Ethan Teng — Founder & Engineer](https://ethanteng.com)

Personal and business website for Ethan Teng: founder and builder of HelloPorch, Uncloud, and Ask Linc, Engineering Lead / Founding Engineer at Navi Nurses, and the person behind Ethan Teng Consulting LLC. The default homepage is personal: the Product Studio layout, with HelloPorch, Uncloud, and Ask Linc beside the founder introduction, followed by Navi Nurses and career background. A persistent Personal / Consulting switch opens the dedicated business side.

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
- `components/work-showcase.tsx`: compact index of HelloPorch, Uncloud, and Ask Linc. Shared messaging, status labels, and image paths come from `PRODUCTS` in `lib/experience.ts`. `NAVI_NURSES` is a separate engineering role; `CURRENT_WORK` combines them for About and both resumes.
- `public/work/*-studio.jpg`: fresh public homepage captures from HelloPorch, Uncloud, and Ask Linc on December 5, 2026. These show public websites, not private application screens. Refresh these and status/pricing labels when the products change.
- `components/github-activity.tsx`: GitHub contributions, now on About below the personal story. Loading this server component is isolated with Suspense; it is no longer on the homepage.
- `components/navbar.tsx`: an always-visible Personal / Consulting segmented switch and navigation for the active mode.
- `components/consulting-nav.tsx`: navigation between services, case studies, collaborations, and approach.
- `components/contact-content.tsx`: shared personal and consulting contact layout, with separate URLs and copy.
- `components/price-card.tsx`: server-rendered offer details, without repeated calls to action.
- `components/scroll-reveals.tsx`: one-time scroll reveals for off-screen work and career content. The server-rendered page stays visible without JavaScript; reduced-motion preferences and printing show everything without animation.
- `app/layout.tsx`: site metadata, illustrated portrait for sharing, navigation, footer, and analytics.
- `components/resume-pdf.tsx`: two-page resume, served by `/api/generate-resume`.

The homepage leads with “Three products. One builder.” and a short introduction. Compact product cards have one website link each; per-product GitHub links live on About. The supplied illustration stays on About and in sharing metadata. Product screenshots replace the older teaser embeds in the compact layout. The design follows the visitor’s light/dark preference, using cool neutrals and blue accents, with no theme JavaScript or saved preference. Print uses light colors.

Personal navigation retains Work, About, Astrophotography, and Contact. The persistent Personal / Consulting switch uses regular links, so Back, refresh, direct visits, and no-JavaScript browsing preserve URL-based mode. Consulting keeps its original prices, deliverables, add-ons, and project inquiry flow. No runtime dependencies or environment variables were added. Contact uses direct email and the existing Calendly booking link.

## Routes

- `/`: personal landing page with HelloPorch first, current work, and earlier career highlights
- `/about`: background, current roles, repository links, illustration, and GitHub activity
- `/approach`: product judgment, technical ownership, and AI-agent-orchestrated delivery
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

- [HelloPorch](https://helloporch.store/) and [the founder story](https://helloporch.store/story): a video-calling app using a family’s existing compatible tablet and big-button phone. Family pilot signups are open. A custom keypad is future work, not the current required device. Ethan started it because his mom could no longer reliably use her phone.
- [Uncloud](https://www.uncloud.life/): household files, passwords, and email on an existing Mac, with private accounts, imports, and remote access. The core app costs $99 once, with optional offsite backup. Buy/download has replaced early-access reservations. The Mac download is delivered by email; no Mac App Store release is implied.
- [Ask Linc](https://asklinc.com/) and [About](https://asklinc.com/about): connected financial accounts, plans, cash-flow forecasts, and what-if scenarios. A calculation engine runs the numbers; AI explains the result. Inputs, assumptions, calculations, and sources are inspectable.
- Navi Nurses’ nursing/caregiving description, engineering role, stack, and production ownership are retained from the existing repository and supplied role details.

The public sites establish product messaging. Founder roles and technical ownership come from Ethan’s supplied background and the existing resume. No start dates, adoption metrics, clinical outcomes, or unverified launch claims were inferred.
