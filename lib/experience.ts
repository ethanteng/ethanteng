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
    summary: "My mom couldn’t reliably use her phone anymore.",
    cardDescription: "I started HelloPorch so she could still call us. It pairs a tablet with a familiar big-button phone, with family photos on the buttons. She presses the person she wants to talk to, and a video call starts on the tablet beside her.",
    description: "Video calling for people with dementia, Parkinson’s, or limited dexterity. Porch connects a family’s tablet to a familiar big-button phone, so pressing a loved one’s photo starts a video call.",
    contribution: "I started HelloPorch because my mom could no longer reliably use her phone. I design and build the app, including the calling controls and the family’s mobile app.",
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
    summary: "I’m building Uncloud for people who’d rather keep their files at home.",
    cardDescription: "It keeps your files, passwords, and a copy of your email on a computer you already own. You can still get to them from your phone or another device, and everyone at home has a private account. It means you can stop paying separately for storage and passwords.",
    description: "Files, passwords, and a copy of your email on your own hardware, without separate cloud storage and password subscriptions. Uncloud runs on an existing Mac, with private household accounts and access from other devices. No server setup needed.",
    contribution: "I design and build Uncloud, including the tools for moving files over, setting up private accounts, and connecting other devices.",
    bullets: [
      "Design and build software for household files, passwords, and email on an existing Mac.",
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
    summary: "Ask Linc is for the money questions that come up when you’re thinking about a change.",
    cardDescription: "Maybe you want to buy a home, take a year off, or retire sooner. I built Linc to help people work through those decisions using their actual finances. Its AI puts together a plan you can change and ask questions about, with the numbers and assumptions there for you to check.",
    description: "Connect your finances and ask about a decision, like retiring sooner or buying a home. Ask Linc builds a plan around your numbers so you can compare options and check the assumptions. A calculation engine does the math; AI explains the results.",
    contribution: "I founded and built Ask Linc, including account connections, cash-flow forecasts, and the chat where people ask financial questions.",
    bullets: [
      "Design and build a financial planning app that answers questions using connected account data.",
      "Keep financial calculations separate from AI explanations, so people can check the inputs, assumptions, and different scenarios."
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
  summary: "Software for the people arranging care at home.",
  description: "Navi Nurses provides private duty nursing and caregiving at home in the Phoenix area. Its team builds care around each person, from post-surgery recovery and complex medical needs to everyday assistance.",
  contribution: "I build and look after the software Navi uses to arrange nursing and caregiving at home. That includes the web and mobile apps, chat, APIs, and the systems that keep them running.",
  bullets: [
    "Build and maintain .NET / XAF APIs, React web and React Native mobile apps, and chat for care teams.",
    "Run Azure infrastructure and CI/CD, release updates, and keep the software reliable.",
    "Direct AI agents to help write and test code; make architecture decisions, review their work, and manage releases."
  ]
};

export const CURRENT_WORK = [...PRODUCTS, NAVI_NURSES];

export const CAREER = [
  {
    company: "meez",
    role: "VP, Growth & Self-Serve Revenue",
    dates: "Mar 2023 – May 2025",
    result: "$0 → $1M+",
    resultLabel: "in annual recurring revenue from self-serve customers in under two years",
    bullets: [
      "Built the way customers could sign up and pay without going through sales.",
      "Reached 50% activation within seven days and helped new users get started in a day instead of a month.",
      "Led work on signup, pricing, customer emails, and tracking how people used the product.",
    ],
  },
  {
    company: "Postman",
    role: "Senior Data Scientist, Growth",
    dates: "Nov 2021 – Feb 2023",
    result: "$100M+",
    resultLabel: "in annual recurring revenue from self-serve customers, supported by my work",
    bullets: [
      "Helped the growth team reach over $100M in annual recurring revenue from self-serve customers.",
      "Built forecasts of free users becoming paying customers that were within 5% of actual results.",
      "Studied how people used the product and ran experiments to decide what to improve.",
    ],
  },
  {
    company: "Recurly",
    role: "Head of Growth",
    dates: "May 2018 – Nov 2020",
    result: "3×",
    resultLabel: "activation rate improvement",
    bullets: [
      "Built the first Growth team and helped customers get started without relying on sales.",
      "Tripled activation and increased average revenue per user 1.5× by testing customer emails and pricing.",
      "Built forecasts using groups of customers who signed up at similar times to help plan sales and marketing.",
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
    description: "Helped develop a digital health platform used by Fortune 500 employers.",
  },
];

export const BUILD_PRINCIPLES = [
  {
    title: "Work out what’s needed.",
    description:
      "I start by understanding what someone is trying to do. Then I build a small version we can try and learn from.",
  },
  {
    title: "Stick with it after launch.",
    description:
      "I work on the app, the code behind it, and the servers it runs on. Getting it live is part of the job; keeping it useful and reliable is the rest.",
  },
  {
    title: "Use AI, and check its work.",
    description:
      "AI agents help me write and test code. I decide how things fit together, review the changes, and check them before releasing an update.",
  },
];
