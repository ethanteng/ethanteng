export const SITE = {
  name: 'Ethan Teng',
  company: 'Ethan Teng Consulting LLC',
  title: 'Founder & Engineer',
  description: 'I design, build, and run HelloPorch, Uncloud, and Ask Linc. Founder and engineer, with full-stack ownership at Navi Nurses. Product, engineering, and growth consulting.',
  email: 'ethan@ethanteng.com',
  phone: '415-867-6937',
  social: { github: 'https://github.com/ethanteng', linkedin: 'https://www.linkedin.com/in/ethanteng' },
  calendly: 'https://calendly.com/ethanteng-sf/plg',
  cta: { primary: '/contact', secondary: '/#work' }
};

export const OFFERS = [
  {
    id: 'audit',
    title: 'Quick Wins Audit',
    summary: 'Find the biggest gaps in your funnel and leave with a clear plan.',
    price: '$3,000',
    duration: '2 weeks',
    format: 'Async + 1 live session',
    bullets: [
      'Funnel review: acquisition → activation → retention',
      'Teardown of tours, onboarding, and in-app prompts',
      '60-minute strategy session with prioritized plan',
      'Written teardown + Loom walkthrough'
    ],
    ideal: 'Early self-serve teams needing direction'
  },
  {
    id: 'buildout',
    title: 'Growth Engine Build-out',
    summary: 'Hands-on implementation across onboarding, lifecycle, and analytics.',
    price: '$10,000 / month',
    duration: '~20 hrs/week',
    bullets: [
      'Onboarding & activation design (email, in-app, tours)',
      'Behavioral tagging + lifecycle campaigns',
      'Product data instrumentation + dashboards',
      'Experimentation strategy + implementation',
      'Weekly check-ins + async collaboration'
    ],
    ideal: 'Lean PMF teams needing a hands-on operator'
  },
  {
    id: 'fractional',
    title: 'Fractional Head of Growth',
    summary: 'Senior growth leadership for your team, roadmap, and next stage.',
    price: 'Custom',
    bullets: [
      'Cross-functional planning (Product, Marketing, Execs)',
      'Team coaching & hiring support',
      'Board/investor updates & roadmap alignment'
    ],
    ideal: 'Post-Series A needing senior growth leadership'
  }
];

export const ADDONS = [
  'Navattic tour design + implementation',
  'Intercom setup or audit',
  'Snowflake/Sigma dashboard builds',
  'User segmentation & lifecycle logic',
  'Onboarding/help-center content'
];

export const ADHOC = { 
  rate: '$250/hour', 
  note: 'Tightly scoped projects, coaching, or second opinions' 
};

export const HIGHLIGHTS = [
  {
    metric: '$0 → $1M+',
    label: 'Self-serve ARR',
    context: 'Under 2 years'
  },
  {
    metric: '50%',
    label: 'Activation rate',
    context: 'Within 7 days'
  },
  {
    metric: '<1 day',
    label: 'Time-to-value',
    context: 'Down from 30 days'
  },
  {
    metric: '<5%',
    label: 'Churn rate',
    context: 'In key cohorts'
  },
  {
    metric: '$100M+',
    label: 'Self-serve ARR',
    context: 'Postman milestone'
  },
  {
    metric: '+50%',
    label: 'PLG revenue growth',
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
    title: '$0 → $1M+ Self-Serve ARR',
    role: 'VP Growth & Self-Serve',
    metrics: [
      { label: 'Self-serve ARR', value: '$1M+', context: 'in under 2 years' },
      { label: 'Activation rate', value: '50%', context: 'within 7 days' },
      { label: 'PQL rate', value: '30%', context: 'within 7 days' },
      { label: 'Time-to-value', value: '<1 day', context: 'down from 30 days' },
      { label: 'Churn', value: '<5%', context: 'in key cohorts (from 30%)' }
    ],
    fullContext: {
      context: 'Early-stage recipe software company with product-market fit but no self-serve motion. High-touch sales only, long time-to-value, unclear activation metrics.',
      constraints: 'Lean team, limited engineering resources, complex product requiring significant user setup and content migration.',
      actions: [
        'Instrumented full-funnel tracking from signup to activation to revenue',
        'Designed and shipped personalized onboarding flows based on user role',
        'Built behavioral segmentation to identify and route PQLs to sales',
        'Created lifecycle email campaigns in Intercom tied to product events',
        'Reduced time-to-value from 30+ days to under 1 day through workflow redesign'
      ],
      results: 'Built self-serve revenue from $0 to $1M+ ARR in under 2 years. 50% activation rate and 30% PQL rate within 7 days. Churn reduced to under 5% in key cohorts.'
    }
  },
  {
    id: 'postman',
    company: 'Postman',
    title: 'Crossed $100M Self-Serve ARR',
    role: 'Growth Data Science',
    metrics: [
      { label: 'Self-serve ARR', value: '$100M+', context: 'milestone achieved' },
      { label: 'PLG revenue growth', value: '+50%', context: 'year-over-year' },
      { label: 'Forecast accuracy', value: '<5%', context: 'variance on free-to-paid' }
    ],
    fullContext: {
      context: 'Scaling PLG motion from tens of millions to $100M+ self-serve ARR. Needed sophisticated forecasting, experimentation, and analytics to support hypergrowth.',
      constraints: null,
      actions: [
        'Built free-to-paid conversion forecasts with <5% variance',
        'Designed experimentation framework for growth team',
        'Instrumented behavioral funnels across millions of users',
        'Created dashboards tracking activation, engagement, and revenue'
      ],
      results: 'Supported +50% PLG revenue growth year-over-year and helped cross $100M self-serve ARR milestone.'
    }
  },
  {
    id: 'recurly',
    company: 'Recurly',
    title: 'Led Sales-led to PLG Shift',
    role: 'Head of Growth',
    metrics: [
      { label: 'Revenue growth', value: '3X', context: 'contributed to acquisition' },
      { label: 'Activation rate', value: '3X', context: 'improvement' },
      { label: 'ARPU increase', value: '1.5X', context: 'through optimization' }
    ],
    fullContext: {
      context: 'Leading company-wide transformation from Sales-led to Product-Led Growth at subscription billing platform powering global brands like Twitch & Paramount+.',
      constraints: null,
      actions: [
        'Led company-wide shift from Sales-led to PLG model',
        'Built first Growth team from scratch',
        'Ran experiments across acquisition, onboarding, and monetization',
        '3X\'d activation rate through lifecycle optimization',
        'Increased ARPU 1.5X through pricing tests and optimization',
        'Introduced cohort-based growth modeling to guide GTM strategy'
      ],
      results: 'Contributed to 3X revenue growth and successful Accel-KKR acquisition through PLG transformation and growth experimentation.'
    }
  },
  {
    id: 'braintree',
    company: 'Braintree/PayPal',
    title: 'Launched ACH Product',
    role: 'Director of Product',
    metrics: [
      { label: 'Market access', value: '$43T', context: 'total addressable market' },
      { label: 'Profitability achieved', value: '6 months', context: 'from product launch' }
    ],
    fullContext: {
      context: 'Launching ACH payment product to access $43 trillion domestic payments market. Needed analytics strategy to track adoption and inform go-to-market.',
      constraints: null,
      actions: [
        'Designed instrumentation strategy for new product line',
        'Built dashboards tracking merchant adoption and transaction volume',
        'Supported GTM with data-driven insights'
      ],
      results: 'Successful product launch into massive addressable market with robust tracking and reporting infrastructure.'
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
    description: 'Navi Nurses provides private duty nursing and caregiving at home in the Phoenix area. As Engineering Lead / Founding Engineer, I own the supporting platform and production outcomes across APIs, web, mobile, chat, and cloud infrastructure.',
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
    description: 'White-label insight delivery platform for Power BI. A plug-and-play, no-code portal built on Power BI Embedded with AI-powered BI Genius for creating custom AI agents from semantic models.',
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
    description: 'Human + AI workforce optimization platform for accounting firms. End-to-end workflows unifying human, financial, and operational planning in a continuous optimization loop.',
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
    description: 'Global leader in precision calibration tools for accurate measurements. Fluke Calibration provides industry-leading instruments and software for metrology institutes and calibration labs worldwide.',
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
