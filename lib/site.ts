export const SITE = {
  name: 'Ethan Teng',
  company: 'Ethan Teng Consulting LLC',
  title: 'Growth consulting for self-serve software',
  description: 'Ethan Teng helps self-serve software teams turn signups into paying customers: onboarding, activation, lifecycle email, pricing, and product analytics. Former VP Growth at meez; growth at Postman and Recurly.',
  email: 'ethan@ethanteng.com',
  phone: '415-867-6937',
  social: { github: 'https://github.com/ethanteng', linkedin: 'https://www.linkedin.com/in/ethanteng' },
  calendly: 'https://calendly.com/ethanteng-sf/plg',
  studio: 'https://baudstudios.com',
  cta: { primary: '/contact', secondary: '/#pricing' }
};

// Single site navigation; the Personal/Consulting split is gone.
export const NAVIGATION = [
  { name: 'Pricing', href: '/#pricing' },
  { name: 'Case studies', href: '/results' },
  { name: 'How it works', href: '/#how' },
  { name: 'About', href: '/about' },
] as const;

// Consulting clients shown on the homepage.
export const CLIENTS = ['Navi Nurses', 'Reporting Hub', 'N2T2', 'Fluke Calibration'];

export const OFFERS = [
  {
    id: 'audit',
    title: 'Product & growth review',
    summary: 'I review how people find your product, get started, and keep using it. You get a list of what to fix first.',
    price: '$3,000',
    duration: '2 weeks',
    format: 'Remote review + one call',
    bullets: [
      'Review of how people find, start using, and return to your product',
      'Review of product tours, signup, and in-app messages',
      '60-minute call to talk through what to do first',
      'Written recommendations and a Loom video'
    ],
    ideal: 'Early teams whose customers sign up on their own'
  },
  {
    id: 'buildout',
    title: 'Ongoing product & growth help',
    summary: 'I work with your team to improve signup, customer emails, and the data you use to make decisions.',
    price: '$10,000 / month',
    duration: '~20 hrs/week',
    bullets: [
      'Help getting new users started, through emails, in-app guidance, and tours',
      'Customer groups and emails based on how people use the product',
      'Tracking and dashboards for product use',
      'Planning, running, and measuring experiments',
      'Weekly check-ins and written updates between calls'
    ],
    ideal: 'Small teams with a product people want and more work than they can get to'
  },
  {
    id: 'fractional',
    title: 'Part-time Head of Growth',
    summary: 'I help lead the team, decide what to work on, and hire or coach the people doing it.',
    price: 'Custom',
    bullets: [
      'Planning with your product, marketing, and leadership teams',
      'Coaching the team and helping with hiring',
      'Updates for your board and investors, and a shared plan for the team'
    ],
    ideal: 'Teams past Series A that need an experienced growth lead'
  }
];

export const ADDONS = [
  'Designing and building Navattic product tours',
  'Setting up or reviewing Intercom',
  'Building dashboards in Snowflake and Sigma',
  'Grouping customers and setting up automated messages',
  'Writing setup guides and help articles'
];

export const ADHOC = {
  rate: '$250/hour',
  note: 'Small projects, coaching, or a second opinion'
};

export const HIGHLIGHTS = [
  {
    metric: '$0 → $1M+',
    label: 'Annual recurring revenue',
    context: 'Under 2 years'
  },
  {
    metric: '50%',
    label: 'Activation rate',
    context: 'Within 7 days'
  },
  {
    metric: '<1 day',
    label: 'Time to get started',
    context: 'Down from 30 days'
  },
  {
    metric: '<5%',
    label: 'Churn rate',
    context: 'In key cohorts'
  },
  {
    metric: '$100M+',
    label: 'Annual recurring revenue',
    context: 'Postman milestone'
  },
  {
    metric: '+50%',
    label: 'Product-led revenue growth',
    context: 'Year-over-year'
  }
];

export const WHAT_I_DO_BEST = [
  {
    title: 'Onboarding & activation that actually convert',
    description: 'Design experiences that guide users to value fast, with personalized flows based on intent and firmographics.'
  },
  {
    title: 'Find & fix funnel leaks fast',
    description: 'Diagnose drop-offs with behavioral data and cohort analysis, then implement targeted fixes that move metrics.'
  },
  {
    title: 'Build growth systems that scale',
    description: 'Instrument tracking, automate campaigns, and create repeatable experimentation loops that compound over time.'
  }
];

export const EXPERIENCE = [
  {
    company: 'meez',
    role: 'VP Growth & Self-Serve',
    highlight: '$0 → $1M+ self-serve ARR in <2 years'
  },
  {
    company: 'Postman',
    role: 'Growth Data Science',
    highlight: 'Crossed $100M self-serve ARR, +50% PLG revenue growth'
  },
  {
    company: 'Braintree/PayPal',
    role: 'Product Analytics',
    highlight: 'Launched ACH into $43T market'
  }
];

export const APPROACH_PRINCIPLES = [
  {
    title: 'Diagnose with data',
    description: 'Start with behavioral and cohort analysis to understand where value breaks down.',
    icon: 'BarChart3'
  },
  {
    title: 'Design for time-to-value',
    description: 'Optimize for hours, not weeks. Every step should move users closer to their first win.',
    icon: 'Zap'
  },
  {
    title: 'Personalize by intent',
    description: 'Route users through different onboarding flows based on their role, company, and goals.',
    icon: 'Users'
  },
  {
    title: 'Route high-intent to sales',
    description: 'Automatically identify and fast-track qualified leads to your sales team.',
    icon: 'Target'
  },
  {
    title: 'Instrument everything',
    description: 'Build robust tracking and dashboards so you can measure what matters and iterate quickly.',
    icon: 'Activity'
  },
  {
    title: 'Build once, scale everywhere',
    description: 'Create systems that work across channels and tools, not one-off hacks.',
    icon: 'Boxes'
  }
];

export const CASE_STUDIES = [
  {
    id: 'meez',
    company: 'meez',
    title: 'From $0 to $1M+ in yearly recurring revenue',
    role: 'VP Growth & Self-Serve',
    metrics: [
      { label: 'Annual recurring revenue', value: '$1M+', context: 'self-serve customers, in under 2 years' },
      { label: 'Activation rate', value: '50%', context: 'within 7 days' },
      { label: 'Qualified for sales follow-up', value: '30%', context: 'within 7 days' },
      { label: 'Time to get started', value: '<1 day', context: 'down from 30 days' },
      { label: 'Churn', value: '<5%', context: 'in key cohorts (from 30%)' }
    ],
    fullContext: {
      context: 'meez made recipe software that people wanted, but every new customer had to go through sales. Getting set up took a long time, and the team needed a clearer picture of where people got stuck.',
      constraints: 'The team was small. The product took time to set up, and customers needed to bring their existing recipes and data over.',
      actions: [
        'Added tracking from signup through first use and payment',
        'Built setup steps for different types of users',
        'Used product activity to identify customers ready for sales follow-up',
        'Created Intercom emails based on what people did in the product',
        'Changed the setup process so people could get started in under a day instead of over a month'
      ],
      results: 'Customers signing up on their own went from $0 to over $1M in annual recurring revenue in under two years. Within seven days, 50% of new users activated and 30% qualified for sales follow-up. Customer churn fell below 5% in key groups.'
    }
  },
  {
    id: 'postman',
    company: 'Postman',
    title: 'Helping the self-serve business reach $100M',
    role: 'Growth Data Science',
    metrics: [
      { label: 'Annual recurring revenue', value: '$100M+', context: 'from self-serve customers' },
      { label: 'Product-led revenue growth', value: '+50%', context: 'year-over-year' },
      { label: 'Forecast accuracy', value: '<5%', context: 'difference from actual free-to-paid results' }
    ],
    fullContext: {
      context: 'Postman’s self-serve business was growing toward $100M in annual recurring revenue. The team needed better forecasts, experiments, and data to decide what to work on.',
      constraints: null,
      actions: [
        'Built forecasts of free users becoming paid customers that were within 5% of actual results',
        'Set up a consistent way for the growth team to run experiments',
        'Tracked how millions of users moved through the product',
        'Built dashboards showing new users getting started, ongoing use, and revenue'
      ],
      results: 'My work supported 50% year-over-year growth in product-led revenue and helped the self-serve business pass $100M in annual recurring revenue.'
    }
  },
  {
    id: 'recurly',
    company: 'Recurly',
    title: 'Making it easier to start without sales',
    role: 'Head of Growth',
    metrics: [
      { label: 'Revenue growth', value: '3X', context: 'contributed to acquisition' },
      { label: 'Activation rate', value: '3X', context: 'improvement' },
      { label: 'Average revenue per user', value: '1.5X', context: 'after pricing and product changes' }
    ],
    fullContext: {
      context: 'At Recurly, I helped customers get started with subscription billing without relying on a sales conversation for every step.',
      constraints: null,
      actions: [
        'Led the move toward customers signing up and getting started on their own',
        'Built the first Growth team',
        'Tested ways to attract customers, help them get started, and turn free users into paying customers',
        'Tripled activation by improving customer messages and the steps for getting started',
        'Increased average revenue per user 1.5× through pricing tests',
        'Built forecasts based on groups of customers to help plan sales and marketing'
      ],
      results: 'This work contributed to 3× revenue growth and Recurly’s acquisition by Accel-KKR.'
    }
  },
  {
    id: 'braintree',
    company: 'Braintree/PayPal',
    title: 'Launching bank payments',
    role: 'Director of Product',
    metrics: [
      { label: 'Market access', value: '$43T', context: 'size of the domestic ACH payments market' },
      { label: 'Profitability achieved', value: '6 months', context: 'from product launch' }
    ],
    fullContext: {
      context: 'Braintree was adding ACH bank payments. I helped the team understand which merchants were using it and how the launch was going.',
      constraints: null,
      actions: [
        'Planned what to track for the new payment product',
        'Built dashboards showing merchant adoption and transaction volume',
        'Used the data to help plan the launch and sales work'
      ],
      results: 'Launched ACH with tracking and reporting in place. The product reached profitability within six months.'
    }
  }
];

export const ABOUT = {
  bio: `I’m the founder and builder of HelloPorch, Uncloud, and Ask Linc, and the Engineering Lead / Founding Engineer at Navi Nurses. I build products, own the technical stack, and stay responsible for what happens in production. Before this, I led product and growth work at meez, Postman, Recurly, and Braintree/PayPal. I studied computer science at Stanford.`,
  bestAt: [
    'Designing onboarding flows that convert signups into activated users',
    'Building behavioral segmentation and lifecycle campaigns',
    'Instrumenting product analytics and growth dashboards',
    'Running tight experiment loops to optimize conversion funnels',
    'Translating product usage into revenue forecasts',
    'Setting up marketing automation and CRM workflows'
  ],
  ifYoureTryingTo: [
    '✅ Turn free signups into paying customers',
    '✅ Cut time-to-value from weeks to days',
    '✅ Build a self-serve motion that scales',
    '✅ Fix a leaky activation or retention funnel',
    '✅ Instrument your product for growth',
    '✅ Hire or coach a growth team'
  ]
};

export const CLIENT_PORTFOLIO = [
  {
    id: 'navinurses',
    name: 'Navi Nurses',
    industry: 'Healthcare',
    description: 'Navi Nurses arranges nursing and caregiving at home in the Phoenix area. I’m the Engineering Lead / Founding Engineer, building and maintaining the web and mobile apps, APIs, chat, and servers.',
    image: '/navinurses.png',
    features: [
      'Patient Management',
      'Nurse Scheduling',
      'Self-Pay Model',
      'Real-time Availability'
    ],
    technologies: [
      '.NET / XAF APIs',
      'React',
      'React Native',
      'Chat',
      'Azure / CI/CD'
    ]
  },
  {
    id: 'reportinghub',
    name: 'Reporting Hub',
    industry: 'Analytics',
    description: 'A portal where companies share Power BI reports under their own brand. It also includes tools for building AI assistants that work with their business data.',
    image: '/reportinghub.png',
    features: [
      'Power BI Embedded',
      'AI Agent Builder',
      'White-Label Portal',
      'Semantic Model Integration'
    ],
    technologies: [
      'Power BI',
      'Azure',
      'React',
      'OpenAI',
      'TypeScript'
    ]
  },
  {
    id: 'n2t2',
    name: 'N2T2',
    industry: 'FinTech',
    description: 'Software that helps accounting firms plan their staffing, finances, and workload, using AI alongside the people doing the work.',
    image: '/n2t2.png',
    features: [
      'Capacity Planning',
      'Workforce Optimization',
      'Financial Modeling',
      'Process Automation'
    ],
    technologies: [
      'React',
      'Next.js',
      'AI/ML',
      'Python',
      'PostgreSQL'
    ]
  },
  {
    id: 'fluke',
    name: 'Fluke Calibration',
    industry: 'Industrial',
    description: 'Tools and software that calibration labs use to check the accuracy of their measurements.',
    image: '/fluke.png',
    features: [
      'Product Catalog',
      'Quote Management',
      'Technical Resources',
      'Global E-commerce'
    ],
    technologies: [
      'Java',
      'Spring',
      'React',
      'Oracle',
      'Salesforce'
    ]
  }
];
