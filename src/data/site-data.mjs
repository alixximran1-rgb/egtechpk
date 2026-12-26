export const SITE = {
  name: 'EG Tech',
  altName: 'EGTechPK',
  url: 'https://egtechpk.com',
  email: 'hello@egtechpk.com',
  phone: '+923396201181',
  phoneDisplay: '+92 339 620 1181',
  whatsappNum: '923396201181',
  instagram: 'https://www.instagram.com/egtech_pk/',
  instagramHandle: '@egtech_pk',
  founder: {
    name: 'Muhammad Hammad Rashid',
    title: 'Co-Founder & Lead Software Architect',
    initials: 'MH',
    email: 'hello@egtechpk.com',
    phone: '+923396201181',
    phoneDisplay: '+92 339 620 1181',
    whatsappNum: '923396201181',
    specialties: 'B2B Web Systems · Custom ERPs · Databases',
    bio: 'Leads software architecture, B2B web builds, custom ERP/CRM dashboards, and clean database engineering.',
    experience: '5+ years of hands-on software engineering',
  },
  coFounder: {
    name: 'Ali Imran Naqvi',
    title: 'Co-Founder · AI Systems, Full-Stack & Automation',
    initials: 'AN',
    email: 'ali.imrannaqvi.dev@gmail.com',
    phone: '+923001691175',
    phoneDisplay: '+92 300 169 1175',
    whatsappNum: '923001691175',
    specialties: 'AI Voice & Agents · Full-Stack Dev · Workflow Automation',
    bio: 'Specializes in 24/7 AI voice calling agents, end-to-end full-stack web engineering, RAG pipelines, and business workflow automation.',
    experience: 'AI Systems, Full-Stack Dev & Automation Lead',
  },
  founders: [
    {
      id: 'founder-hammad',
      name: 'Muhammad Hammad Rashid',
      title: 'Co-Founder & Lead Software Architect',
      initials: 'MH',
      email: 'hello@egtechpk.com',
      phone: '+923396201181',
      phoneDisplay: '+92 339 620 1181',
      whatsappNum: '923396201181',
      specialties: 'Web Systems · Custom ERP/CRM · Cloud Architecture',
      bio: 'Architects high-trust business websites, multi-branch ERPs, and durable backend infrastructure.',
    },
    {
      id: 'founder-ali',
      name: 'Ali Imran Naqvi',
      title: 'Co-Founder · AI Systems, Full-Stack & Automation',
      initials: 'AN',
      email: 'ali.imrannaqvi.dev@gmail.com',
      phone: '+923001691175',
      phoneDisplay: '+92 300 169 1175',
      whatsappNum: '923001691175',
      specialties: 'AI Voice Calling · Full-Stack Engineering · Automation',
      bio: 'Engineers 24/7 AI phone callers, grounded WhatsApp assistants, full-stack web apps, and automated lead pipelines.',
    },
  ],
  location: {
    city: 'Lahore',
    region: 'Punjab',
    country: 'PK',
    label: 'Based in Lahore · Serving clients worldwide',
    lat: 31.5204,
    lng: 74.3587,
  },
  themeColor: '#04060F',
  googleVerification: 'JzKI0H54mUrs1hLfq-YlDnv9sKMleImc1YNsOn1Abw0',
  ogImage: 'https://egtechpk.com/media/og-cover.jpg',
  logoPath: '/assets/img/egtech-logo.png',
  effectiveDate: 'December 15, 2026',
  sitemapDate: '2026-12-22',
};

export const NAV_LINKS = [
  { href: '/', label: 'Studio', key: 'home' },
  { href: '/services/', label: 'Services & Pricing', key: 'services' },
  { href: '/work/', label: 'Sample Builds', key: 'work' },
  { href: '/about/', label: 'About', key: 'about' },
  { href: '/payments/', label: 'Payments', key: 'payments' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];

export const CURRENCIES = {
  usa: {
    key: 'usa',
    country: 'USA',
    code: 'USD',
    symbol: '$',
    fxRate: 1,
    roundStep: 5,
    label: 'USA · USD ($)',
    shortLabel: 'USD ($)',
    flagSvg: `<svg class="flag-icon" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#B22234"/><path d="M0 2.5h24M0 5.5h24M0 8.5h24M0 11.5h24M0 14.5h24" stroke="#FFFFFF" stroke-width="1.2"/><rect width="10.5" height="8.5" rx="1" fill="#3C3B6E"/><circle cx="2.5" cy="2.3" r=".6" fill="#fff"/><circle cx="5.2" cy="2.3" r=".6" fill="#fff"/><circle cx="7.9" cy="2.3" r=".6" fill="#fff"/><circle cx="3.8" cy="4.3" r=".6" fill="#fff"/><circle cx="6.5" cy="4.3" r=".6" fill="#fff"/><circle cx="2.5" cy="6.3" r=".6" fill="#fff"/><circle cx="5.2" cy="6.3" r=".6" fill="#fff"/><circle cx="7.9" cy="6.3" r=".6" fill="#fff"/></svg>`,
    prices: {
      web_market: '$750+',
      web_start: 'From $399',
      software_market: '$1,800+',
      software_start: 'From $950',
      shopify_market: '$900+',
      shopify_start: 'From $499',
      design_market: '$350+',
      design_start: 'From $199',
      ai_market: '$850+',
      ai_start: 'From $449',
      retainer_web_market: '$180 / mo',
      retainer_web_price: '$119 / mo',
      retainer_ai_market: '$240 / mo',
      retainer_ai_price: '$149 / mo',
      retainer_eng_market: 'Agency Rate -35%',
      retainer_eng_price: 'Custom / mo',
      budget_1: 'Under $400',
      budget_2: '$400 – $950',
      budget_3: '$950 – $2,200',
      budget_4: '$2,200+',
      faq_cost:
        'Our US rates stay 40–47% below traditional agencies: Brand/UI from $199, Business Websites from $399, AI Voice & Chatbots from $449, Online Stores from $499, and Custom Software & Dashboards from $950. You receive a written fixed quote before starting.',
      faq_retainer:
        'Every project includes 14 to 30 days of post-launch warranty support. Ongoing monthly maintenance and AI operations retainers run from $119–$149/mo — well below standard US agency retainers.',
      ai_pricing:
        'US Launch Rates (USD): Brand/UI from $199, Websites from $399, AI Voice & Bots from $449, Stores from $499, Custom Software from $950, plus $119–$149/mo retainers.',
    },
  },
  uk: {
    key: 'uk',
    country: 'UK',
    code: 'GBP',
    symbol: '£',
    fxRate: 0.79,
    roundStep: 5,
    label: 'UK · GBP (£)',
    shortLabel: 'GBP (£)',
    flagSvg: `<svg class="flag-icon" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.6"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5"/><path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.8"/></svg>`,
    prices: {
      web_market: '£590+',
      web_start: 'From £319',
      software_market: '£1,420+',
      software_start: 'From £749',
      shopify_market: '£710+',
      shopify_start: 'From £395',
      design_market: '£275+',
      design_start: 'From £159',
      ai_market: '£670+',
      ai_start: 'From £349',
      retainer_web_market: '£145 / mo',
      retainer_web_price: '£95 / mo',
      retainer_ai_market: '£190 / mo',
      retainer_ai_price: '£119 / mo',
      retainer_eng_market: 'Agency Rate -35%',
      retainer_eng_price: 'Custom / mo',
      budget_1: 'Under £350',
      budget_2: '£350 – £750',
      budget_3: '£750 – £1,800',
      budget_4: '£1,800+',
      faq_cost:
        'Our UK rates are 40–47% below typical London/regional agencies: Brand/UI from £159, Business Websites from £319, AI Voice & Chatbots from £349, Online Stores from £395, and Custom Software from £749. Written fixed quotes are agreed upfront.',
      faq_retainer:
        'Every project includes 14 to 30 days of post-launch warranty support. Optional monthly care & AI ops retainers run £95–£119/mo — comfortably below standard UK retainers.',
      ai_pricing:
        'UK Rates (GBP): Brand/UI from £159, Websites from £319, AI Voice & Bots from £349, Stores from £395, Custom Software from £749, plus £95–£119/mo care plans.',
    },
  },
  au: {
    key: 'au',
    country: 'Australia',
    code: 'AUD',
    symbol: 'A$',
    fxRate: 1.54,
    roundStep: 5,
    label: 'Australia · AUD (A$)',
    shortLabel: 'AUD (A$)',
    flagSvg: `<svg class="flag-icon" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#00008B"/><rect width="12" height="8" fill="#012169"/><path d="M0 0l12 8M12 0L0 8" stroke="#fff" stroke-width="1.6"/><path d="M0 0l12 8M12 0L0 8" stroke="#E4002B" stroke-width=".8"/><path d="M6 0v8M0 4h12" stroke="#fff" stroke-width="2.5"/><path d="M6 0v8M0 4h12" stroke="#E4002B" stroke-width="1.4"/><circle cx="6" cy="12" r="1.4" fill="#fff"/><circle cx="18" cy="4" r=".9" fill="#fff"/><circle cx="20.5" cy="7.5" r=".9" fill="#fff"/><circle cx="16.2" cy="8.2" r=".9" fill="#fff"/><circle cx="18.5" cy="12" r="1" fill="#fff"/></svg>`,
    prices: {
      web_market: 'A$1,150+',
      web_start: 'From A$599',
      software_market: 'A$2,770+',
      software_start: 'From A$1,460',
      shopify_market: 'A$1,380+',
      shopify_start: 'From A$769',
      design_market: 'A$540+',
      design_start: 'From A$299',
      ai_market: 'A$1,300+',
      ai_start: 'From A$689',
      retainer_web_market: 'A$275 / mo',
      retainer_web_price: 'A$179 / mo',
      retainer_ai_market: 'A$370 / mo',
      retainer_ai_price: 'A$229 / mo',
      retainer_eng_market: 'Agency Rate -35%',
      retainer_eng_price: 'Custom / mo',
      budget_1: 'Under A$600',
      budget_2: 'A$600 – A$1,500',
      budget_3: 'A$1,500 – A$3,400',
      budget_4: 'A$3,400+',
      faq_cost:
        'Our Australian rates are 40–47% below typical local agency pricing: Brand/UI from A$299, Business Websites from A$599, AI Voice & Chatbots from A$689, Online Stores from A$769, and Custom Software from A$1,460.',
      faq_retainer:
        'Every build includes 14 to 30 days of post-launch warranty support. Optional monthly care & AI ops retainers run A$179–A$229/mo with flexible month-to-month terms.',
      ai_pricing:
        'Australian Rates (AUD): Brand/UI from A$299, Websites from A$599, AI Voice & Bots from A$689, Stores from A$769, Custom Software from A$1,460, plus A$179–A$229/mo retainers.',
    },
  },
  pk: {
    key: 'pk',
    country: 'Pakistan',
    code: 'PKR',
    symbol: 'Rs',
    fxRate: 95,
    roundStep: 500,
    label: 'Pakistan · PKR (Rs)',
    shortLabel: 'PKR (Rs)',
    flagSvg: `<svg class="flag-icon" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#01411C"/><rect width="6.5" height="16" fill="#FFFFFF"/><circle cx="15.6" cy="8" r="4.1" fill="#FFFFFF"/><circle cx="16.9" cy="7.2" r="3.4" fill="#01411C"/><polygon points="18,4.6 18.5,6.1 20,6.1 18.8,7 19.2,8.4 18,7.6 16.8,8.4 17.2,7 16,6.1 17.5,6.1" fill="#FFFFFF"/></svg>`,
    prices: {
      web_market: 'Rs 55,000+',
      web_start: 'From Rs 35,000',
      software_market: 'Rs 145,000+',
      software_start: 'From Rs 89,000',
      shopify_market: 'Rs 70,000+',
      shopify_start: 'From Rs 45,000',
      design_market: 'Rs 28,000+',
      design_start: 'From Rs 18,000',
      ai_market: 'Rs 65,000+',
      ai_start: 'From Rs 39,000',
      retainer_web_market: 'Rs 18,000 / mo',
      retainer_web_price: 'Rs 12,000 / mo',
      retainer_ai_market: 'Rs 25,000 / mo',
      retainer_ai_price: 'Rs 16,000 / mo',
      retainer_eng_market: 'Agency Rate -35%',
      retainer_eng_price: 'Custom / mo',
      budget_1: 'Under Rs 35,000',
      budget_2: 'Rs 35,000 – Rs 85,000',
      budget_3: 'Rs 85,000 – Rs 180,000',
      budget_4: 'Rs 180,000+',
      faq_cost:
        'For Pakistani businesses, we price locally rather than charging dollar rates: Brand/UI from Rs 18,000, Business Websites from Rs 35,000, AI Voice & WhatsApp Bots from Rs 39,000, Online Stores from Rs 45,000, and Custom Software & Dashboards from Rs 89,000.',
      faq_retainer:
        'Every project includes 14 to 30 days of post-launch support. Optional monthly care & AI automation plans in Pakistan start at Rs 12,000–Rs 16,000/mo.',
      ai_pricing:
        'Pakistan Local Rates (PKR): Brand/UI from Rs 18,000, Websites from Rs 35,000, AI Voice & Bots from Rs 39,000, Stores from Rs 45,000, Custom Software from Rs 89,000, plus Rs 12,000–Rs 16,000/mo plans.',
    },
  },
};

export const SERVICES = [
  {
    id: 'web',
    num: '01',
    slug: 'web-development',
    href: '/services/web-development/',
    anchor: 'web',
    name: 'Web Development',
    shortName: 'Web Platforms',
    eyebrow: 'Web Development · 45% below agency rate',
    metaTitle: 'Web Development Company in Lahore | B2B Websites & Landing Pages — EG Tech',
    metaDesc:
      'Clean, fast business websites & landing pages from $399 internationally or Rs 35,000 in Pakistan. Full code and domain ownership.',
    headline: 'Fast business websites built to bring calls and quote requests.',
    summary:
      'Clean company websites, service pages, and landing pages designed to load fast on mobile, show up on Google, and turn visitors into WhatsApp & email inquiries.',
    priceKey: 'web_start',
    marketKey: 'web_market',
    numericPrice: 399,
    marketUsd: 750,
    savings: '45% below market',
    timeline: '1–3 weeks',
    bestFor: 'B2B companies, service firms & product launches',
    tags: ['Next.js', 'React', 'WordPress', 'Technical SEO'],
    techScope: [
      'Most agency websites struggle with slow bloated builders, broken mobile spacing, and missing semantic structure. At EG Tech, every business website is built with clean modular components, strict Core Web Vitals optimization (compact assets, Brotli/Deflate compression, zero render-blocking bloat), and conversion-focused page hierarchy.',
      'Whether you need a corporate website for international B2B RFP buyers, a regional clinic portal in Lahore, or a fast SaaS marketing site, we engineer complete SEO metadata, canonical discipline, OpenGraph social cards, Schema.org structured data, and dual Email + WhatsApp lead routing out of the box.',
    ],
    whatWeBuild: [
      'Responsive enterprise layouts engineered for desktop and mobile',
      'Clean semantic HTML, Core Web Vitals tuning, and structured JSON-LD schema',
      'Direct email inquiry routing, CRM webhooks, and WhatsApp lead integration',
      'CMS setup so your team can update pages without touching code',
    ],
    industries: [
      'B2B SaaS & Tech Startups',
      'Healthcare Clinics & Medical Practices',
      'Logistics, Legal & Consulting Firms',
      'Real Estate & Local Service Brands',
    ],
    deliverables: [
      'Complete design + production frontend/CMS build',
      'Domain deployment, SSL hardening, and CDN caching',
      'On-page SEO metadata, sitemap, and analytics setup',
      'Handover documentation + 14 days post-launch warranty',
    ],
    workflow: [
      '01 Discovery & Architecture',
      '02 UI Design System',
      '03 Production Build',
      '04 QA & Launch',
    ],
    relatedDemoId: 'apex-b2b',
    faqs: [
      {
        q: 'Are your websites optimized for Google SEO and mobile speed?',
        a: 'Yes. Every site ships with semantic HTML, clean URL structures, fast Core Web Vitals, OpenGraph tags, XML sitemaps, and page-specific JSON-LD structured data.',
      },
      {
        q: 'Can you integrate forms with WhatsApp and my domain email?',
        a: 'Yes. We configure clean inquiry forms routing directly to your business email alongside instant pre-filled WhatsApp lead handoffs.',
      },
      {
        q: 'Will I be able to edit text and pages later without a developer?',
        a: 'Yes — we can deploy a clean CMS (WordPress or headless CMS) or supply cleanly documented modular templates with 100% source ownership.',
      },
      {
        q: 'How do you handle international currencies or multi-country visitors?',
        a: 'We can configure lightweight country/currency switchers (USD, GBP, AUD, PKR) and clean hreflang signals so overseas buyers see pricing in their own currency immediately.',
      },
      {
        q: 'What hosting setup do you deploy onto?',
        a: 'We deploy onto your existing cPanel, Cloudflare Pages, Vercel, or VPS with HTTPS/HSTS headers, cache lifetimes, and zero vendor lock-in.',
      },
    ],
  },
  {
    id: 'software',
    num: '02',
    slug: 'custom-software',
    href: '/services/custom-software/',
    anchor: 'software',
    name: 'Custom Software & ERP',
    shortName: 'Custom Software',
    eyebrow: 'Custom Software & ERP · 47% below agency rate',
    metaTitle: 'Custom Software, ERP & CRM Development in Lahore — EG Tech',
    metaDesc:
      'Custom ERP/CRM dashboards, clinic systems & business portals from $950 internationally or Rs 89,000 in Pakistan. Full source ownership.',
    headline: 'Internal systems, portals, and ERP/CRM dashboards built around your workflow.',
    summary:
      'Replace fragile spreadsheets with secure role-based dashboards, clinic/inventory systems, automated reporting, and API integrations.',
    priceKey: 'software_start',
    marketKey: 'software_market',
    numericPrice: 950,
    marketUsd: 1800,
    savings: '47% below market',
    timeline: '3–8 weeks',
    bestFor: 'Healthcare clinics, logistics, agencies & growing operations',
    tags: ['React', 'Node.js', 'Python', 'PostgreSQL', 'REST APIs'],
    techScope: [
      'Growing teams reach a breaking point when critical operations live in shared Excel files — duplicate entries, broken formulas, no permission controls, and zero multi-branch visibility. We replace chaotic spreadsheets with clean relational PostgreSQL schemas, strict role-based access control (Admin, Manager, Staff, Client), and real-time KPI dashboards.',
      'Each custom ERP, CRM, or internal management tool is delivered iteratively with weekly staging deployments so your managers test live workflows early. We integrate cleanly with existing accounting exports, barcode/POS printers, payment gateways, and automated PDF invoice or WhatsApp status alerts.',
    ],
    whatWeBuild: [
      'Custom ERP, CRM, billing, and multi-branch management dashboards',
      'Role-based access control (RBAC) and secure authentication',
      'Automated PDF invoicing, audit logs, and real-time operational KPIs',
      'Clean API integrations with accounting, WhatsApp, and payment systems',
    ],
    industries: [
      'Multi-Branch Healthcare Clinics & Labs',
      'Wholesale Inventory & Retail POS Operations',
      'Logistics, Dispatch & Fleet Management',
      'Client Portals for Service & B2B Agencies',
    ],
    deliverables: [
      'Technical specification + interactive UI prototype',
      'Full-stack build with relational database & automated backups',
      'Staff onboarding walkthrough + admin user guide',
      '30 days of post-launch stabilization & support included',
    ],
    workflow: [
      '01 Workflow Mapping',
      '02 System Architecture',
      '03 Sprint Builds & Staging',
      '04 Rollout & Training',
    ],
    relatedDemoId: 'medcore-erp',
    faqs: [
      {
        q: 'Can you replace our existing Excel or Google Sheets operations cleanly?',
        a: 'Yes. We map your exact spreadsheet formulas and approval roles into a relational PostgreSQL database with secure logins, audit trails, and instant CSV/PDF exports.',
      },
      {
        q: 'Who owns the custom software source code and database?',
        a: 'You own 100% of the repository, database schema, cloud servers, and documentation upon delivery — zero recurring licensing fees or vendor lock-in.',
      },
      {
        q: 'Do you provide staff training and post-launch bug support?',
        a: 'Yes. Every custom software build includes staff onboarding walkthroughs and 30 days of included post-launch stabilization support.',
      },
      {
        q: 'Can multiple branches or remote teams use the system simultaneously?',
        a: 'Yes. Our web-based dashboards support multi-branch inventory, branch-level permissions, real-time sync, and daily automated database backups.',
      },
      {
        q: 'How do you handle sensitive medical, financial, or customer records?',
        a: 'We enforce encrypted HTTPS transport, hashed authentication, parameterized SQL queries, role isolation, and sign mutual NDAs before project kickoff.',
      },
    ],
  },
  {
    id: 'shopify',
    num: '03',
    slug: 'shopify-development',
    href: '/services/shopify-development/',
    anchor: 'shopify',
    name: 'Shopify Store Development',
    shortName: 'Shopify Stores',
    eyebrow: 'Shopify Store Development · 45% below agency rate',
    metaTitle: 'Shopify Store Developer in Lahore | Custom Stores & CRO — EG Tech',
    metaDesc:
      'Custom Shopify store setup, bundle carts & COD verification from $499 internationally or Rs 45,000 in Pakistan.',
    headline: 'Conversion-focused Shopify flagships built to maximize checkout trust.',
    summary:
      'Custom Dawn/Liquid storefront customization, mobile-first product pages, local & international gateways, and clean inventory workflows.',
    priceKey: 'shopify_start',
    marketKey: 'shopify_market',
    numericPrice: 499,
    marketUsd: 900,
    savings: '45% below market',
    timeline: '1–4 weeks',
    bestFor: 'D2C brands, retail launches & store redesigns',
    tags: ['Shopify', 'Liquid', 'Dawn', 'CRO', 'Payments'],
    techScope: [
      'Most Shopify stores lose paid ad traffic at the product page and cart step because of cluttered third-party apps, slow mobile image loading, and weak checkout trust signals. We customize clean Dawn/Liquid themes natively — building bundle selectors, variant swatches, sticky mobile add-to-cart bars, and slide-out cart upsells without paying monthly app bloat.',
      'For Pakistani and international D2C brands exporting to the UK, US, Australia, and GCC, we configure end-to-end shipping zones, local COD verification or international Stripe/PayPal gateways, structured Product schema for Google Shopping, and clean fulfillment walkthroughs for your operations staff.',
    ],
    whatWeBuild: [
      'Custom brand styling and conversion-tested product detail pages',
      'Bundle upsells, cart drawer optimization, and fast mobile checkout',
      'Stripe, PayPal, COD, and regional Pakistani/GCC payment setups',
      'Shipping zones, tax configuration, and essential app integrations',
    ],
    industries: [
      'Skincare, Cosmetics & Wellness Brands',
      'Apparel, Footwear & Boutique Fashion',
      'Electronics, Accessories & Home Goods',
      'Cross-Border D2C Exporters (UK / US / UAE)',
    ],
    deliverables: [
      'Launch-ready storefront with mobile & speed optimization',
      'Up to 50 products structured with collections and SEO meta',
      'End-to-end checkout, shipping, and notification testing',
      'Recorded 30-min walkthrough for daily order fulfillment',
    ],
    workflow: [
      '01 Brand & Store Audit',
      '02 Theme & PDP Build',
      '03 Catalog & Payments',
      '04 QA & Launch',
    ],
    relatedDemoId: 'aether-shopify',
    faqs: [
      {
        q: 'Can you set up both Pakistani COD/local gateways and international Stripe/PayPal?',
        a: 'Yes. We configure local COD rules, Pakistani payment processors, or international Stripe/PayPal/Shopify Payments setups matched to your entity.',
      },
      {
        q: 'Do you slow down stores with expensive third-party apps?',
        a: 'No. We build clean Liquid sections (slide-out cart upsells, swatches, trust bars) natively inside your theme so your mobile speed stays fast without app bloat.',
      },
      {
        q: 'Can you redesign an existing slow or low-converting Shopify store?',
        a: 'Yes. We audit your current product pages, cart drop-off, and speed bottlenecks and overhaul the storefront cleanly without losing existing SEO URLs.',
      },
      {
        q: 'How many products and collections are included in the launch setup?',
        a: 'Our Shopify Launch build includes full configuration for up to 50 products, collection filtering, policy pages, shipping zones, and tax settings (more available on request).',
      },
      {
        q: 'Can you connect an AI WhatsApp assistant for order status and pre-sale questions?',
        a: 'Yes. You can bundle our Shopify store build with an AI WhatsApp/web support bot to answer sizing, shipping, and COD confirmation questions 24/7.',
      },
    ],
  },
  {
    id: 'design',
    num: '04',
    slug: 'brand-ui-design',
    href: '/services/brand-ui-design/',
    anchor: 'design',
    name: 'Brand & UI/UX Design',
    shortName: 'Brand & UI Design',
    eyebrow: 'Brand & UI/UX Design · 43% below agency rate',
    metaTitle: 'Brand Identity & UI/UX Design Studio in Lahore | Figma Kits — EG Tech',
    metaDesc:
      'Logo systems, brand kits & Figma UI prototypes from $199 internationally or Rs 18,000 in Pakistan. Full editable source files included.',
    headline: 'Visual identity systems and Figma UI kits that elevate market authority.',
    summary:
      'Cohesive logos, brand guidelines, high-clarity SaaS UI prototypes, and marketing assets built so your business commands enterprise trust.',
    priceKey: 'design_start',
    marketKey: 'design_market',
    numericPrice: 199,
    marketUsd: 350,
    savings: '43% below market',
    timeline: '3–10 days',
    bestFor: 'Startups rebranding, SaaS teams & commercial launches',
    tags: ['Figma', 'Illustrator', 'UI Systems', 'Brand Kits'],
    techScope: [
      'First impressions decide whether enterprise and international buyers trust your brand enough to request a quote. We design cohesive visual systems — geometric logos, accessible color palettes, crisp typography scales, and reusable Figma UI component libraries — built specifically to translate cleanly into production code.',
      'Unlike freelance graphic packs that hand over flattened images you cannot scale, every EG Tech design deliverable ships with structured Figma files, vector SVG/AI source assets, social/deck templates, and a practical brand usage PDF your team or external engineers can follow effortlessly.',
    ],
    whatWeBuild: [
      'Logo systems, typography hierarchy, and accessible color palettes',
      'Interactive Figma UI prototypes for web apps and mobile workflows',
      'LinkedIn, pitch deck, banner, and social campaign templates',
      'Print-ready packaging, stationery, and vendor-ready vector files',
    ],
    industries: [
      'New Startups Launching Brand Identity',
      'SaaS Products Needing Figma UI Systems',
      'E-Commerce Brands Upgrading Packaging & Socials',
      'Corporate Rebrands & Pitch Decks',
    ],
    deliverables: [
      'Design exploration concepts + structured revision rounds',
      'Editable source files (Figma / AI / SVG)',
      'Production export pack (PNG, SVG, WebP, PDF)',
      'Brand style guide PDF for your internal team',
    ],
    workflow: [
      '01 Brand Brief',
      '02 Visual Direction',
      '03 UI & Asset Refinement',
      '04 Source Handover',
    ],
    relatedDemoId: 'apex-b2b',
    faqs: [
      {
        q: 'Do we receive editable Figma, Illustrator, and vector source files?',
        a: 'Yes. Every design package includes clean editable source files plus export packs (SVG, PNG, WebP, print-ready PDF) and brand color/font guidelines.',
      },
      {
        q: 'Can you design our web or mobile app UI before development starts?',
        a: 'Yes. We create interactive Figma clickable prototypes first so you can validate every screen before engineering begins.',
      },
      {
        q: 'How many revision rounds are included?',
        a: 'Each package includes structured exploration concepts followed by clear revision rounds until the visual system matches your brand direction.',
      },
      {
        q: 'Do you design UI systems ready for Tailwind CSS or React developers?',
        a: 'Yes. We structure spacing tokens, color variables, responsive breakpoints, and component states in Figma so development handoff is exact.',
      },
      {
        q: 'Can we bundle brand identity with our website or Shopify launch?',
        a: 'Yes. Bundling Brand & UI Design with Web or Shopify development cuts total timeline and lowers combined launch cost.',
      },
    ],
  },
  {
    id: 'ai',
    num: '05',
    slug: 'ai-chatbots',
    href: '/services/ai-chatbots/',
    anchor: 'ai',
    name: 'AI Voice Calling & Agents',
    shortName: 'AI Voice & Agents',
    eyebrow: 'AI Calling & Automation · 47% below agency rate',
    metaTitle: 'AI Voice Calling Agents, WhatsApp Bots & Automation — EG Tech',
    metaDesc:
      '24/7 AI inbound/outbound calling agents, COD verification & WhatsApp bots from $449 internationally or Rs 39,000 in Pakistan.',
    headline: '24/7 AI voice calling and WhatsApp agents that book leads and confirm orders.',
    summary:
      'Natural inbound/outbound AI phone agents, automated COD confirmation callers, and grounded WhatsApp Cloud bots synced straight to your calendar and CRM.',
    priceKey: 'ai_start',
    marketKey: 'ai_market',
    numericPrice: 449,
    marketUsd: 850,
    savings: '47% below market',
    timeline: '1–3 weeks',
    bestFor: 'Clinics, real estate teams, service businesses & COD e-commerce brands',
    tags: ['Vapi / Retell Voice', 'OpenAI Realtime', 'WhatsApp Cloud API', 'Twilio / CRM'],
    techScope: [
      'Missed phone calls and slow WhatsApp replies cost service businesses and stores their highest-intent buyers. We engineer sub-second AI voice calling agents (using Twilio/Telnyx telephony, Vapi/Retell routing, ElevenLabs voices, and OpenAI Realtime) alongside RAG-grounded WhatsApp Cloud API agents synced to your actual pricing, calendar slots, and order tables.',
      'Your AI voice receptionist answers incoming calls 24/7 in natural English, Urdu, or Roman Urdu, qualifies budget or symptoms, locks appointments straight into your calendar, and runs automated outbound confirmation calls for Shopify Cash-on-Delivery (COD) orders — escalating warm prospects to human staff in one click.',
    ],
    whatWeBuild: [
      '24/7 inbound AI receptionists that answer calls and book calendar slots',
      'Outbound AI lead-followup and E-Commerce COD order confirmation callers',
      'RAG-grounded Meta WhatsApp Cloud API & website lead-qualification bots',
      'Real-time call transcripts, recordings & CRM / Google Sheets synchronization',
    ],
    industries: [
      'Clinics, Dental Practices & Diagnostic Centers',
      'Shopify & Cash-on-Delivery (COD) Online Stores',
      'Real Estate Brokerages & Home Service Teams',
      'SaaS Sales Desks & Educational Consultancies',
    ],
    deliverables: [
      'Configured AI voice persona + telephony number or SIP routing',
      'Knowledge base RAG index over your verified pricing & policies',
      'Live calendar booking, WhatsApp follow-up & CRM webhook sync',
      '30 days of call transcript review and guardrail refinement',
    ],
    workflow: [
      '01 Call Flow & Script Design',
      '02 Voice & RAG Grounding',
      '03 Telephony & CRM Integration',
      '04 QA & Call Tuning',
    ],
    relatedDemoId: 'egdesk-ai',
    faqs: [
      {
        q: 'Can the AI actually make and answer real phone calls?',
        a: 'Yes. We connect Twilio/SIP telephony with low-latency AI voice pipelines (Vapi, Retell, ElevenLabs, and OpenAI Realtime) so the assistant handles inbound reception and outbound follow-up or COD verification calls automatically.',
      },
      {
        q: 'How do you prevent the AI from quoting wrong prices or hallucinating?',
        a: 'Both voice and WhatsApp agents use Retrieval-Augmented Generation (RAG) constrained strictly to your verified pricing sheets, FAQs, and live API endpoints, with confidence thresholds that transfer uncertain calls to your staff.',
      },
      {
        q: 'Can it call Shopify customers to confirm Cash-on-Delivery (COD) orders?',
        a: 'Yes. When an unverified COD order arrives on Shopify, our workflow triggers an automated AI confirmation call and WhatsApp verification message, flagging confirmed vs. high-risk orders before dispatch.',
      },
      {
        q: 'Does it work in English as well as bilingual Urdu / Roman Urdu?',
        a: 'Yes. We tune voice pronunciation and WhatsApp prompts for clean English (US/UK/AU) as well as bilingual Pakistani customer support and local appointment flows.',
      },
      {
        q: 'Do you also provide ongoing call tuning and API monitoring?',
        a: 'Yes. Our $149/mo US (Rs 16,000/mo PK) AI Voice & Automation Ops retainer covers weekly transcript audits, knowledge base updates, webhook monitoring, and conversion tracking.',
      },
    ],
  },
];

export const RETAINERS = [
  {
    id: 'care',
    badge: 'Save 34%',
    marketKey: 'retainer_web_market',
    priceKey: 'retainer_web_price',
    title: 'Web & Shopify Care Plan',
    desc: 'Keep your corporate site or Shopify flagship fast, backed up, and continuously improved.',
    features: [
      '24/7 uptime, SSL & Core Web Vitals monitoring',
      'Scheduled backups, security patches & theme/app checks',
      'Up to 4 hours/month of landing page, CRO, or content updates',
      'Priority WhatsApp & email response under 4 business hours',
    ],
    ctaSubject: 'Web & Shopify Care Plan ($119/mo)',
  },
  {
    id: 'ai-ops',
    badge: 'Save 35%',
    marketKey: 'retainer_ai_market',
    priceKey: 'retainer_ai_price',
    title: 'AI Voice & Automation Ops',
    desc: 'Continuous call-script tuning, transcript audits, RAG catalog syncs, and telephony/API monitoring.',
    features: [
      'Weekly AI call recording & chat transcript guardrail audits',
      'Unlimited catalog, pricing, doctor-slot & FAQ knowledge syncs',
      'Twilio / Vapi voice routing & WhatsApp Cloud webhook monitoring',
      'Monthly call deflection, booking rate & ROI summary report',
    ],
    ctaSubject: 'AI Voice & Automation Ops ($149/mo)',
  },
  {
    id: 'dedicated',
    badge: 'Startup Rate',
    marketKey: 'retainer_eng_market',
    priceKey: 'retainer_eng_price',
    title: 'Dedicated Engineering Retainer',
    desc: 'Ongoing roadmap sprints for businesses running custom ERP, SaaS, or multi-system stacks at lean startup rates.',
    features: [
      'Reserved weekly development capacity directly with the engineering lead',
      'New module rollouts, API integrations & database scaling',
      'Staging environment previews before every production release',
      'Quarterly architecture & security review',
    ],
    ctaSubject: 'Dedicated Engineering Retainer',
  },
];

export const BUNDLES = [
  {
    tag: 'Most Requested · AI Growth Desk',
    title: 'AI Voice Caller + WhatsApp Reception Pipeline',
    desc: '24/7 inbound AI phone receptionist paired with official WhatsApp Cloud booking, reminders & instant CRM lead sync.',
    serviceParam: 'AI Voice Calling & Agents',
  },
  {
    tag: 'E-Commerce ROAS & COD Guard',
    title: 'Shopify Flagship + AI COD Confirmation Engine',
    desc: 'Fast Liquid storefront with automated AI outbound confirmation calls and WhatsApp follow-ups to slash COD return rates.',
    serviceParam: 'Shopify Store Development',
  },
  {
    tag: 'Operations Modernization',
    title: 'Custom ERP Dashboard + B2B Authority Platform',
    desc: 'Replace manual spreadsheets with role-based multi-branch software and a conversion-ready corporate front door.',
    serviceParam: 'Custom Software & ERP',
  },
];

export const DEMOS = [
  {
    id: 'medcore-erp',
    code: 'Sample Build',
    category: 'software',
    categoryLabel: 'Custom Software / ERP',
    badge: 'Sample Build · Healthcare ERP',
    title: 'MedCore Ops — Multi-Branch Clinic & Healthcare ERP',
    summary:
      'Interactive concept demonstrating how we replace clinic spreadsheets with role-based patient scheduling, doctor queues, billing invoices, and branch KPIs.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Role-Based Auth'],
    timeline: '4–6 weeks typical build',
    highlights: [
      'Multi-branch reception queue & instant slot conflict prevention',
      'Automated itemized PDF invoicing & daily cash reconciliation',
      'Doctor, receptionist, and admin permission isolation',
    ],
    architecture: {
      layers: [
        { name: 'Client Portal', detail: 'React + TypeScript role-scoped dashboards for Reception, Doctors & Admin' },
        { name: 'API & Auth', detail: 'Node.js REST API, JWT sessions, branch-level RBAC middleware' },
        { name: 'Data & Docs', detail: 'PostgreSQL relational schema, automated daily backups & PDF invoice generator' },
      ],
      metrics: ['Sub-120ms query response', 'Zero spreadsheet race conditions', 'Full audit log per billing action'],
    },
    preview: {
      url: 'demo.egtechpk.com/medcore-ops',
      kpis: [
        { label: 'Today Appointments', val: '148', delta: '+14% vs avg' },
        { label: 'Wait Time', val: '8 min', delta: 'Down 42%' },
        { label: 'Collection Rate', val: '99.4%', delta: 'Synced' },
      ],
      rows: [
        { col1: 'Dr. Sara Tariq · Cardiology', col2: '14 / 16 slots', status: 'Active' },
        { col1: 'Lab Diagnostics · Gulberg', col2: '22 pending', status: 'On Track' },
        { col1: 'Pharmacy Inventory Sync', col2: '3 low-stock alerts', status: 'Review' },
      ],
        screens: [
        {
          label: 'Appointments',
          kpis: [
            { label: 'Today Appointments', val: '148', delta: '+14% vs avg' },
            { label: 'Wait Time', val: '8 min', delta: 'Down 42%' },
            { label: 'Collection Rate', val: '99.4%', delta: 'Synced' },
          ],
          rows: [
            { col1: 'Dr. Sara Tariq · Cardiology', col2: '14 / 16 slots', status: 'Active' },
            { col1: 'Lab Diagnostics · Gulberg', col2: '22 pending', status: 'On Track' },
            { col1: 'Pharmacy Stock Check', col2: '3 low-stock alerts', status: 'Review' },
          ],
        },
        {
          label: 'Billing & PDFs',
          kpis: [
            { label: 'Daily Billed', val: 'Rs 482k', delta: 'Matched' },
            { label: 'Open Invoices', val: '4', delta: 'Flagged' },
            { label: 'Receipt Print', val: '24 sec', delta: '1-Click PDF' },
          ],
          rows: [
            { col1: 'INV-4821 · Consultation Bill', col2: 'Paid · Card / Cash', status: 'Issued' },
            { col1: 'INV-4822 · Lab Package', col2: 'Lab + Medicine Total', status: 'Verified' },
            { col1: 'Daily Cash Closing', col2: 'Shift A · Zero shortage', status: 'Locked' },
          ],
        },
      ],
    },
  },
  {
    id: 'aether-shopify',
    code: 'Sample Build',
    category: 'shopify',
    categoryLabel: 'Shopify Storefront',
    badge: 'Sample Build · Shopify Storefront',
    title: 'Aether Botanics — Conversion-Focused Shopify Flagship',
    summary:
      'Studio showcase illustrating clean D2C store architecture: speed-tuned Dawn customization, bundle tier upsells, sticky mobile add-to-cart, and global gateway readiness.',
    stack: ['Shopify Liquid', 'Dawn Theme', 'Bundle Cart', 'Stripe / COD'],
    timeline: '2–3 weeks typical build',
    highlights: [
      'Above-the-fold clarity with trust badges & shipping estimator',
      'Slide-out cart drawer with tiered free-shipping & bundle upsell',
      'Structured product schema for clean Google Shopping indexing',
    ],
    architecture: {
      layers: [
        { name: 'Theme Engine', detail: 'Custom Shopify Liquid Dawn architecture — zero heavy third-party script bloat' },
        { name: 'Cart & CRO', detail: 'Native drawer cart with tiered shipping progress, variant swatches & bundle pricing' },
        { name: 'Checkout & Sync', detail: 'Local COD rules + Stripe/international currencies + WhatsApp order alerts' },
      ],
      metrics: ['95+ mobile Lighthouse target', 'Zero recurring cart-app fees', 'Structured Product JSON-LD'],
    },
    preview: {
      url: 'demo.egtechpk.com/aether-shopify',
      kpis: [
        { label: 'Mobile Speed Target', val: '95+', delta: 'Clean Liquid' },
        { label: 'Cart Upsell Ready', val: '3-Step', delta: 'No bloat apps' },
        { label: 'Checkout Flow', val: 'COD + Card', delta: 'Multi-currency' },
      ],
      rows: [
        { col1: 'Hydra Repair Serum (50ml)', col2: '$42.00 · Bundle Ready', status: 'In Stock' },
        { col1: '3-Step Routine Kit (-15%)', col2: '$98.00 · Featured', status: 'Popular' },
        { col1: 'Express Checkout Verification', col2: 'Stripe + Local Pay', status: 'Verified' },
      ],
      screens: [
        {
          label: 'Storefront',
          kpis: [
            { label: 'Mobile Speed Target', val: '95+', delta: 'Clean Liquid' },
            { label: 'Cart Upsell Ready', val: '3-Step', delta: 'No bloat apps' },
            { label: 'Checkout Flow', val: 'COD + Card', delta: 'Multi-currency' },
          ],
          rows: [
            { col1: 'Hydra Repair Serum (50ml)', col2: '$42.00 · Bundle Ready', status: 'In Stock' },
            { col1: '3-Step Routine Kit (-15%)', col2: '$98.00 · Featured', status: 'Popular' },
            { col1: 'Express Checkout Verification', col2: 'Stripe + Local Pay', status: 'Verified' },
          ],
        },
        {
          label: 'Cart & COD',
          kpis: [
            { label: 'Free Shipping Bar', val: 'Unlocked', delta: 'Tiered AOV' },
            { label: 'Bundle Attach', val: '+28%', delta: 'Slide Drawer' },
            { label: 'COD Confirm', val: 'WhatsApp', delta: 'Auto-verified' },
          ],
          rows: [
            { col1: 'Tier 1: Free Express Shipping', col2: 'Unlocked at $75 cart', status: 'Applied' },
            { col1: '1-Click Routine Add-on', col2: 'Cleanser +15% off', status: 'Active' },
            { col1: 'GCC / PK COD Address Guard', col2: 'OTP & pin verified', status: 'Synced' },
          ],
        },
      ],
    },
  },
  {
    id: 'apex-b2b',
    code: 'Sample Build',
    category: 'web',
    categoryLabel: 'Business Website',
    badge: 'Sample Build · Business Website',
    title: 'Apex Freight — Fast Business Website & Quote Portal',
    summary:
      'Clean company website built to explain services clearly, rank on Google, load in under a second on phones, and send quote requests straight to your email and WhatsApp.',
    stack: ['Next.js / HTML', 'Clean Design', 'Google SEO', 'WhatsApp Leads'],
    timeline: '1–3 weeks typical build',
    highlights: [
      'Written clearly so international and local buyers immediately understand your offer',
      'Instant quote requests delivered straight to your email and WhatsApp',
      'Fast phone loading, SSL security, and clean Google search setup included',
    ],
    architecture: {
      layers: [
        { name: 'Fast Frontend', detail: 'Clean mobile-first design engineered for sub-second loading everywhere' },
        { name: 'Lead Capture', detail: '2-step quote form delivered to your domain email & WhatsApp at once' },
        { name: 'Google Ready', detail: 'Search titles, structured business data, clean URLs & sitemap setup' },
      ],
      metrics: ['Under 1 sec load', 'Clear mobile layout', 'You own the entire site'],
    },
    preview: {
      url: 'demo.egtechpk.com/apex-b2b',
      kpis: [
        { label: 'Google Ready', val: '100%', delta: 'Search Setup' },
        { label: 'Quote Form', val: '2-Step', delta: 'Email + WhatsApp' },
        { label: 'Mobile Speed', val: '< 1 sec', delta: 'Fast Load' },
      ],
      rows: [
        { col1: 'Instant Freight Quote Form', col2: 'Sends details straight to inbox', status: 'Live Demo' },
        { col1: 'Services & Trust Pages', col2: 'Clear benefits + FAQs', status: 'Structured' },
        { col1: 'Regional Offices Directory', col2: 'Lahore · Dubai · London', status: 'Indexed' },
      ],
      screens: [
        {
          label: 'Website & Leads',
          kpis: [
            { label: 'Google Ready', val: '100%', delta: 'Search Setup' },
            { label: 'Quote Form', val: '2-Step', delta: 'Email + WhatsApp' },
            { label: 'Mobile Speed', val: '< 1 sec', delta: 'Fast Load' },
          ],
          rows: [
            { col1: 'Instant Freight Quote Form', col2: 'Sends details straight to inbox', status: 'Live Demo' },
            { col1: 'Services & Trust Pages', col2: 'Clear benefits + FAQs', status: 'Structured' },
            { col1: 'Regional Offices Directory', col2: 'Lahore · Dubai · London', status: 'Indexed' },
          ],
        },
        {
          label: 'Google SEO',
          kpis: [
            { label: 'Speed Score', val: '99 / 100', delta: 'Fast Hosting' },
            { label: 'Search Setup', val: 'Ready', delta: 'Clean URLs' },
            { label: 'Lead Alert', val: 'Instant', delta: 'Email + Phone' },
          ],
          rows: [
            { col1: 'Google Business & Service Tags', col2: 'Built into every page', status: 'Passed' },
            { col1: 'Automatic Sitemap & Links', col2: 'Easy for Google to index', status: 'Clean' },
            { col1: 'Direct WhatsApp Copy', col2: 'Every inquiry lands fast', status: 'Active' },
          ],
        },
      ],
    },
  },
  {
    id: 'egdesk-ai',
    code: 'Sample Build',
    category: 'ai',
    categoryLabel: 'AI Calling & WhatsApp Bot',
    badge: 'Sample Build · AI Phone & WhatsApp',
    title: 'VoxDesk AI — 24/7 AI Phone Calling, COD Confirm & WhatsApp',
    summary:
      'Automated AI phone receptionist and WhatsApp assistant that answers missed calls, books customer slots, confirms Cash-on-Delivery orders by voice, and sends summaries to your team.',
    stack: ['AI Voice Calling', 'Phone Routing', 'WhatsApp Cloud', 'Your Docs'],
    timeline: '1–3 weeks typical build',
    highlights: [
      'Answers phone calls 24/7 and books customer appointments straight to your calendar',
      'Places automatic voice calls to confirm Cash-on-Delivery orders before shipping',
      'Replies on WhatsApp using only your real prices and business policies',
    ],
    architecture: {
      layers: [
        { name: 'AI Phone Line', detail: 'Answers incoming calls or places automated COD confirmation calls 24/7' },
        { name: 'Verified Answers', detail: 'Reads straight from your price sheets and FAQs so it never guesses wrong' },
        { name: 'Staff Handoff', detail: 'Saves call recording, notes & WhatsApp summary straight for your team' },
      ],
      metrics: ['Replies under 1 second', 'Answers many calls at once', 'English & Urdu support'],
    },
    preview: {
      url: 'demo.egtechpk.com/voxdesk-ai',
      kpis: [
        { label: 'Answer Speed', val: 'Under 1s', delta: '24/7 Coverage' },
        { label: 'Bookings Filled', val: '78%', delta: 'Calendar Synced' },
        { label: 'Fake COD Cut', val: '-34%', delta: 'Voice Verified' },
      ],
      rows: [
        { col1: 'Incoming Clinic Call · Appointment', col2: 'Booked Thu 4:00 PM', status: 'Confirmed' },
        { col1: 'COD Confirm Call · Order #8492', col2: 'Customer verified address', status: 'Approved' },
        { col1: 'WhatsApp Follow-up Message', col2: 'Sent summary to customer', status: 'Delivered' },
      ],
      screens: [
        {
          label: 'AI Phone Calls',
          kpis: [
            { label: 'Answer Speed', val: 'Under 1s', delta: '24/7 Coverage' },
            { label: 'Bookings Filled', val: '78%', delta: 'Calendar Synced' },
            { label: 'Fake COD Cut', val: '-34%', delta: 'Voice Verified' },
          ],
          rows: [
            { col1: 'Incoming Clinic Call · Appointment', col2: 'Booked Thu 4:00 PM', status: 'Confirmed' },
            { col1: 'COD Confirm Call · Order #8492', col2: 'Customer verified address', status: 'Approved' },
            { col1: 'Ready Buyer · Warm Transfer', col2: 'Sent to manager phone', status: 'Connected' },
          ],
        },
        {
          label: 'WhatsApp Bot',
          kpis: [
            { label: 'Reply Speed', val: '< 2 sec', delta: 'Zero Guessing' },
            { label: 'Trained Files', val: '42 Docs', delta: 'Prices + FAQs' },
            { label: 'Languages', val: 'EN + UR', delta: 'Roman Urdu' },
          ],
          rows: [
            { col1: 'Price Quotes From Your Sheet', col2: 'USD / GBP / AUD / PKR', status: 'Exact' },
            { col1: 'Smart Human Takeover', col2: 'Sends tricky questions to staff', status: 'Safe' },
            { col1: 'Google Sheets & CRM Log', col2: 'Name · Need · Budget saved', status: 'Live' },
          ],
        },
      ],
    },
  },
];

export const ESTIMATOR = {
  services: [
    { id: 'web', name: 'Web Development', shortName: 'Web Platforms', numericPrice: 399, marketUsd: 750, timeline: '1–3 weeks' },
    { id: 'software', name: 'Custom Software & ERP', shortName: 'Custom Software', numericPrice: 950, marketUsd: 1800, timeline: '3–8 weeks' },
    { id: 'shopify', name: 'Shopify Store Development', shortName: 'Shopify Stores', numericPrice: 499, marketUsd: 900, timeline: '1–4 weeks' },
    { id: 'design', name: 'Brand & UI/UX Design', shortName: 'Brand & UI Design', numericPrice: 199, marketUsd: 350, timeline: '3–10 days' },
    { id: 'ai', name: 'AI Voice Calling & Agents', shortName: 'AI Voice & Agents', numericPrice: 449, marketUsd: 850, timeline: '1–3 weeks' },
  ],
  tiers: [
    { key: 'launch', label: 'Launch / MVP', desc: 'Core deliverables, fast turnaround', multiplier: 1, weekAdd: 0 },
    { key: 'growth', label: 'Growth / Multi-Module', desc: 'Custom workflows, CMS & integrations', multiplier: 1.65, weekAdd: 1 },
    { key: 'enterprise', label: 'Enterprise / Custom', desc: 'Multi-branch scale, RBAC & full QA', multiplier: 2.6, weekAdd: 3 },
  ],
  addons: [
    { key: 'voice', label: 'AI Voice Reception / Call Flow', usd: 190, marketUsd: 340, weekAdd: 1 },
    { key: 'whatsapp', label: 'WhatsApp Lead Automation', usd: 110, marketUsd: 200, weekAdd: 1 },
    { key: 'seo', label: 'Google Search & Analytics Setup', usd: 90, marketUsd: 160, weekAdd: 0 },
    { key: 'express', label: 'Priority Express Delivery', usd: 140, marketUsd: 250, weekAdd: -1 },
  ],
};

export const TECH_STACK = {
  engineering: [
    'TypeScript',
    'JavaScript',
    'Python',
    'React',
    'Next.js',
    'Node.js',
    'Shopify Liquid',
    'Flutter & Dart',
    'PHP',
    'PostgreSQL',
  ],
  aiAndCloud: [
    'OpenAI Realtime',
    'Vapi & Retell Voice',
    'Twilio Telephony',
    'ElevenLabs',
    'Anthropic Claude',
    'Google Gemini',
    'WhatsApp Cloud',
    'n8n Workflows',
    'RAG Vector Search',
    'Google Cloud & AWS',
  ],
};

export const AI_PRACTICAL_PILLARS = [
  {
    num: '01',
    title: 'AI Voice Calling & Reception',
    desc: 'Answer inbound calls 24/7, qualify callers, and book real appointments straight to your calendar.',
  },
  {
    num: '02',
    title: 'COD Order Confirm Calls',
    desc: 'Place automated outbound confirmation calls and WhatsApp checks before couriers dispatch cash orders.',
  },
  {
    num: '03',
    title: 'Grounded WhatsApp Agents',
    desc: 'Reply strictly from verified PDFs, pricing files, and policy docs with zero hallucination risk.',
  },
  {
    num: '04',
    title: 'Instant CRM & Staff Handoff',
    desc: 'Push recordings, transcripts, customer budgets, and warm call transfers straight to your team.',
  },
];

export const PRINCIPLES = [
  {
    num: '01',
    title: 'Talk Directly to the Builder',
    desc: 'You work directly with the engineer scoping and building your system, so details never get lost through non-technical reps.',
  },
  {
    num: '02',
    title: 'Fixed Price Before Starting',
    desc: 'You receive a written deliverable list, timeline, and fixed cost upfront. Weekly staging links let you review real progress.',
  },
  {
    num: '03',
    title: '100% Ownership in Your Name',
    desc: 'Source code repositories, domains, cloud servers, and Figma files stay registered under your accounts with no lock-in.',
  },
  {
    num: '04',
    title: 'Mutual NDA Available',
    desc: 'We gladly sign an NDA before reviewing internal workflows, clinic records, financial spreadsheets, or product plans.',
  },
  {
    num: '05',
    title: 'Web, Store, Backend & AI Together',
    desc: 'Your brand UI, marketing site, custom dashboard, Shopify checkout, and WhatsApp bot integrate cleanly under one team.',
  },
  {
    num: '06',
    title: 'Post-Launch Support Included',
    desc: 'Every launch includes 14 to 30 days of bug-fix warranty, plus optional monthly maintenance if you want ongoing help.',
  },
];

export const PROCESS_STEPS = [
  {
    step: 'Step 1 · Brief',
    title: 'Brief & Discovery',
    desc: 'Send your requirements by email (hello@egtechpk.com) or WhatsApp. We review your goals and constraints the same day.',
  },
  {
    step: 'Step 2 · Quote',
    title: 'Scope & Fixed Quote',
    desc: 'You receive a written breakdown of deliverables, stack, milestones, and exact cost before any commitment.',
  },
  {
    step: 'Step 3 · Staging',
    title: 'Weekly Staging Builds',
    desc: 'We share live preview links each week so you can click through features and request adjustments early.',
  },
  {
    step: 'Step 4 · Launch',
    title: 'Launch & Handover',
    desc: 'We deploy with SSL, caching, and clean documentation, backed by warranty support or an optional care plan.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'EG Tech rebuilt our Shopify store in under two weeks. Checkout clarity improved immediately and our first-month online orders doubled.',
    author: 'Ayesha K.',
    role: 'Retail Boutique Owner',
  },
  {
    quote:
      'Our old spreadsheets were creating daily errors. Hammad engineered a management dashboard that our entire clinic staff adopted on day one.',
    author: 'Omar S.',
    role: 'Healthcare Clinic Manager',
  },
  {
    quote:
      'Clear scope, responsive communication, and a web platform that gives our company the credibility to pitch much larger international accounts.',
    author: 'Danish R.',
    role: 'B2B Startup Founder',
  },
];

export const GENERAL_FAQS = [
  {
    q: 'How much does a typical project cost?',
    priceKey: 'faq_cost',
    a: 'Our US rates stay 40–47% below traditional agencies: Brand/UI from $199, Business Websites from $399, AI Voice & Chatbots from $449, Online Stores from $499, and Custom Software & Dashboards from $950 (with dedicated local PKR pricing in Pakistan). You receive a written fixed quote before starting.',
  },
  {
    q: 'How long will my project take?',
    a: 'Brand kits take 3–10 days, business websites and AI chatbots typically ship in 1–3 weeks, Shopify stores take 1–4 weeks, and custom software takes 3–8 weeks depending on scope. You receive weekly staging previews throughout.',
  },
  {
    q: 'Do you work with international clients outside Pakistan?',
    a: 'Yes. While we are based in Lahore, Pakistan, we work with clients across the UAE, UK, Europe, and North America. Communication runs smoothly via email (hello@egtechpk.com), scheduled video calls, and async WhatsApp updates across time zones.',
  },
  {
    q: 'Who owns the source code, designs, and hosting accounts?',
    a: 'You do — 100%. Once a milestone or project is completed and paid, every repository, domain, cloud account, and Figma/source file belongs entirely to your company with zero vendor lock-in.',
  },
  {
    q: 'Do you sign NDAs before reviewing internal workflows?',
    a: 'Yes. We routinely sign mutual NDAs before you share proprietary processes, customer records, or product roadmaps.',
  },
  {
    q: 'What happens after launch? Do you offer monthly support?',
    priceKey: 'faq_retainer',
    a: 'Every build includes a 14-to-30-day post-launch warranty for fixes. Beyond launch, you can choose one of our monthly care & AI ops retainers ($119–$149/mo US, £95–£119/mo UK, or Rs 12,000–Rs 16,000/mo PK) or reach out anytime for new feature sprints.',
  },
  {
    q: 'Can you audit or upgrade an existing website or Shopify store?',
    a: 'Yes. Share your live URL via the inquiry form or WhatsApp and we will run a fast technical, UX, and conversion review to recommend either a targeted overhaul or a clean rebuild.',
  },
  {
    q: 'How do we get started today?',
    a: 'Submit a quick brief on our Contact page or reach Muhammad Hammad Rashid (hello@egtechpk.com) or Ali Imran Naqvi (ali.imrannaqvi.dev@gmail.com) via Mail or WhatsApp for a direct reply within hours.',
  },
];

export const PAYMENT_RAILS = [
  {
    tag: 'USA · UK · Australia · Global',
    shortLabel: 'Cards & Local Bank',
    title: 'Payoneer Card Checkout & Local Receiving',
    desc: 'We send an official invoice link where you pay directly by Visa / Mastercard, or transfer locally via US ACH, UK Faster Payments, or Australian BSB in USD, GBP, or AUD.',
    bullets: [
      'No Payoneer account needed for clients paying by card',
      'Pay in USD, GBP, or AUD without international wire fees',
      'Instant digital payment confirmation & receipt',
    ],
  },
  {
    tag: 'Lowest FX Cost',
    shortLabel: 'Wise / Remitly',
    title: 'Wise or Remitly Direct to Bank IBAN',
    desc: 'Already use Wise or Remitly? Send GBP, USD, or AUD straight to our official Pakistani bank IBAN at near mid-market exchange rates.',
    bullets: [
      'Typically arrives in minutes to a few hours',
      'Full bank IBAN & SWIFT details printed on your PDF invoice',
      'Ideal for repeat sprints and monthly retainers',
    ],
  },
  {
    tag: 'Enterprise & B2B',
    shortLabel: 'SWIFT Wire',
    title: 'Direct Corporate SWIFT Bank Transfer',
    desc: 'For larger custom software and ERP contracts (From $950), corporate finance teams can remit directly via international SWIFT wire.',
    bullets: [
      'Cleared through our registered Pakistani export bank account',
      'Official itemized commercial invoice & NDA included',
      'Typical settlement in 3–5 business days',
    ],
  },
  {
    tag: 'Pakistan Clients',
    shortLabel: 'IBFT / Raast',
    title: 'Local Pakistani Bank Transfer (PKR)',
    desc: 'Clients inside Lahore, Karachi, Islamabad, and across Pakistan can pay directly in PKR via Raast or instant IBFT bank transfer with zero gateway surcharges.',
    bullets: [
      'Instant IBFT / Raast confirmation via WhatsApp or email',
      'Supports Meezan Bank & HBL local transfers',
      'PKR pricing visible across all service pages',
    ],
  },
];

export const PAYMENT_FAQS = [
  {
    q: 'How can international clients in the USA, UK, or Australia pay EG Tech?',
    a: 'You can pay securely via Visa/Mastercard invoice checkout links (Payoneer), local bank transfer in USD (ACH), GBP (Faster Payments), or AUD (BSB), or send directly from Wise/Remitly to our Pakistani business bank IBAN.',
  },
  {
    q: 'Do you accept PayPal?',
    a: 'PayPal does not support receiving commercial funds directly in Pakistan. Instead, we send a secure Payoneer card-payment invoice link so you can pay in seconds using any Visa or Mastercard without needing a Payoneer account.',
  },
  {
    q: 'When are project payments due?',
    a: 'Websites, Brand UI, AI Agents, and Store builds under $800 (or Rs 80,000 in Pakistan) use a 50% upfront deposit and 50% on staging approval prior to live launch. Larger custom software and ERP/CRM builds ($800+ / $950+) follow a 40% / 30% / 30% milestone schedule.',
  },
  {
    q: 'Do we get an official invoice and full code ownership?',
    a: 'Yes. Every payment is backed by an itemized PDF invoice, and 100% of source code, Figma design files, and hosting credentials belong to you upon final milestone settlement.',
  },
];
