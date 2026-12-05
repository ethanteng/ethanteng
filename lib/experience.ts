// Current roles are undated until start dates are supplied.
// Product messaging checked against the live official sites on December 5, 2026.
// See README for sources; contribution scope retains supplied roles and stack.
export const PRODUCTS = [
  {
    id: "helloporch",
    company: "HelloPorch",
    role: "Founder / Builder",
    url: "https://helloporch.store/",
    category: "Accessible communication",
    status: "Family pilot",
    summary: "Video calls for people who struggle with phones.",
    cardDescription: "An app for your tablet, paired with familiar big buttons. One press brings family closer.",
    description: "A video-calling app for people who struggle with phones. Porch runs on a family’s compatible iPad or Android tablet, connected to a familiar big-button phone. Families can join the pilot; a custom keypad is planned for later.",
    contribution: "I started HelloPorch because my mom could no longer reliably use her phone. I own the product and engineering, from the simple calling controls to the family’s mobile experience.",
    bullets: [
      "Founded HelloPorch to make family video calls easier for people with dementia, Parkinson’s, or limited dexterity.",
      "Build the tablet app and family calling experience, using existing tablets and familiar big-button phones."
    ],
    social: {
      github: "https://github.com/ethanteng/helloporch"
    },
    preview: "/work/helloporch-studio.jpg"
  },
  {
    id: "uncloud",
    company: "Uncloud",
    role: "Founder / Builder",
    url: "https://www.uncloud.life/",
    category: "Household cloud",
    status: "Mac · $99 once",
    summary: "Your files, passwords, and email. On your own Mac.",
    cardDescription: "Private storage for your household, on hardware you own. One purchase for the core app.",
    description: "Files, passwords, and email for your household, kept on your own Mac and accessible from your devices. Private accounts, imports, and remote access without server setup. The core app costs $99 once; offsite backup is an optional add-on.",
    contribution: "I founded Uncloud and own its product and engineering, from bringing existing data over to private household access and everyday use.",
    bullets: [
      "Own product and engineering for household files, passwords, and email on existing Mac hardware.",
      "Build with ASP.NET Core, React/TypeScript, and SQLite, including private accounts, imports, and remote access."
    ],
    social: {
      github: "https://github.com/ethanteng/homebase"
    },
    preview: "/work/uncloud-studio.jpg"
  },
  {
    id: "ask-linc",
    company: "Ask Linc",
    role: "Founder / Builder",
    url: "https://asklinc.com/",
    category: "Financial planning · AI",
    status: "Financial planning",
    summary: "AI explains the plan. A calculation engine does the math.",
    cardDescription: "Connect your finances, compare what-ifs, and see the inputs and assumptions behind the answer.",
    description: "Ask a financial question and explore a plan built around your accounts. A calculation engine runs the numbers; AI explains the results. Compare scenarios and inspect the inputs, assumptions, calculations, and sources behind the plan.",
    contribution: "I founded and built Ask Linc, owning the product and engineering from account connections and cash-flow forecasts to the conversational planning experience.",
    bullets: [
      "Own product and engineering for conversational financial planning with connected account data.",
      "Separate financial calculations from AI explanations, with inspectable inputs, assumptions, and scenario analysis."
    ],
    social: {
      github: "https://github.com/ethanteng/finsight"
    },
    preview: "/work/ask-linc-studio.jpg"
  }
];

export const NAVI_NURSES = {
  social: undefined,
  id: "navi-nurses",
  company: "Navi Nurses",
  role: "Engineering Lead / Founding Engineer",
  url: "https://navinurses.com",
  category: "In-home nursing & caregiving",
  summary: "The technology behind care delivery.",
  description: "Navi Nurses provides private duty nursing and caregiving at home in the Phoenix area. Its team builds care around each person, from post-surgery recovery and complex medical needs to everyday assistance.",
  contribution: "I own the platform behind care delivery, from APIs and mobile apps to architecture, releases, and production reliability. I use AI agents across delivery and stay responsible for the result.",
  bullets: [
    "Own .NET / XAF APIs, React web, React Native mobile applications, and chat for the platform supporting care teams.",
    "Run Azure infrastructure and CI/CD, with responsibility for releases and production reliability.",
    "Orchestrate AI agents across delivery, retaining ownership of architecture, review, and production outcomes."
  ]
};

export const CURRENT_WORK = [...PRODUCTS, NAVI_NURSES];

export const CAREER = [
  {
    company: "meez",
    role: "VP, Growth & Self-Serve Revenue",
    dates: "Mar 2023 – May 2025",
    result: "$0 → $1M+",
    resultLabel: "self-serve ARR in under two years",
    bullets: [
      "Built the self-serve revenue motion from scratch, owning strategy and execution.",
      "Reached 50% activation within seven days and reduced time-to-value from a month to a day.",
      "Owned onboarding, pricing, lifecycle campaigns, and the product analytics foundation.",
    ],
  },
  {
    company: "Postman",
    role: "Senior Data Scientist, Growth",
    dates: "Nov 2021 – Feb 2023",
    result: "$100M+",
    resultLabel: "self-serve ARR milestone supported",
    bullets: [
      "Helped the growth team scale the self-serve business past $100M ARR.",
      "Built free-to-paid forecasting with less than 5% variance from actuals.",
      "Used behavioral analysis, experiments, and reporting to guide product decisions.",
    ],
  },
  {
    company: "Recurly",
    role: "Head of Growth",
    dates: "May 2018 – Nov 2020",
    result: "3×",
    resultLabel: "activation rate improvement",
    bullets: [
      "Built the first Growth team and led the shift toward product-led growth.",
      "Tripled activation and increased average revenue per user 1.5× through lifecycle and pricing experiments.",
      "Introduced cohort-based growth modeling to guide go-to-market strategy.",
    ],
  },
  {
    company: "Braintree / PayPal",
    role: "Product leadership",
    dates: "Apr 2016 – Nov 2017",
    result: "ACH",
    resultLabel: "first bank payment method launched",
    bullets: [
      "Led the launch of ACH as Braintree’s first bank payment method.",
      "Coordinated product delivery across more than 15 engineering and operations teams.",
      "Led work on global card routing and managed product managers and data analysts.",
    ],
  },
];

export const EARLIER_ROLES = [
  {
    company: "Daylight",
    role: "Head of Product & Growth",
    dates: "2020–2021",
    description:
      "Led the launch of a consumer banking app for the LGBTQ+ community.",
  },
  {
    company: "Zipongo",
    role: "Senior Product Manager",
    dates: "2015–2016",
    description: "Scaled a digital health platform for Fortune 500 employers.",
  },
];

export const BUILD_PRINCIPLES = [
  {
    title: "Start with the problem.",
    description:
      "Get clear on what someone needs to do. Make product and architecture decisions around that, then build the smallest useful version.",
  },
  {
    title: "Own the whole system.",
    description:
      "The interface, APIs, infrastructure, and release process all shape the experience. My responsibility continues after the code ships.",
  },
  {
    title: "Direct the agents. Own the result.",
    description:
      "I use an AI-agent-orchestrated delivery workflow, with human judgment on architecture, review, verification, and what reaches production.",
  },
];
