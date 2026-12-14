import type { FaqItem, ServiceCategory } from './agencyData';

export type ServiceSlug =
  | 'web-development'
  | 'ecommerce-development'
  | 'digital-marketing'
  | 'business-automation'
  | 'ai-solutions'
  | 'custom-software'
  | 'technology-consulting';

export type ServiceIconKey =
  | 'layout'
  | 'shopping-bag'
  | 'megaphone'
  | 'workflow'
  | 'bot'
  | 'code'
  | 'compass';

export interface ServiceProcessStage {
  step: string;
  title: string;
  detail: string;
}

export interface DetailedService {
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  index: string;
  name: string;
  shortName: string;
  iconName: ServiceIconKey;
  bookingCategory: ServiceCategory;
  tagline: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  summary: string;
  investmentNote: string;
  capabilities: string[];
  problems: string[];
  solutions: string[];
  deliverables: string[];
  process: ServiceProcessStage[];
  benefits: string[];
  faqs: FaqItem[];
  relatedSlugs: ServiceSlug[];
}

export interface IndustryItem {
  name: string;
  description: string;
}

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    name: 'Early-Stage Startups & SaaS',
    description:
      'Launch-ready marketing sites, MVP web applications, onboarding flows, and measurable acquisition funnels built for speed and iteration.',
  },
  {
    name: 'E-Commerce & D2C Retail',
    description:
      'Fast mobile storefronts, headless Shopify architectures, payment gateway integrations, and automated WhatsApp order support.',
  },
  {
    name: 'Healthcare, Clinics & Wellness',
    description:
      'Patient-friendly websites, 24/7 WhatsApp appointment assistants, intake forms, and automated consultation reminders.',
  },
  {
    name: 'Logistics & Field Operations',
    description:
      'Custom dispatch boards, driver status updates, automated PDF manifests, and internal CRMs replacing error-prone spreadsheets.',
  },
  {
    name: 'Professional Services & B2B Agencies',
    description:
      'Authority websites, SEO-ready service architectures, automated lead qualification pipelines, and client reporting portals.',
  },
  {
    name: 'Local & Regional Growth Businesses',
    description:
      'Conversion-focused websites, local search optimization, and targeted ad funnels for growing businesses in Mohali, Chandigarh Tricity, across India, and worldwide.',
  },
];

export const DETAILED_SERVICES: DetailedService[] = [
  {
    slug: 'web-development',
    path: '/services/web-development',
    index: '01',
    name: 'Website Development',
    shortName: 'Website Development',
    iconName: 'layout',
    bookingCategory: 'Premium High-Converting Websites',
    tagline: 'Custom Website Development Services',
    heroTitle: 'High-converting websites built for',
    heroAccent: 'speed & clarity.',
    heroDescription:
      'We engineer modern, mobile-first business websites, landing pages, and startup platforms designed to load fast, rank cleanly on Google, and turn visitors into qualified enquiries.',
    summary:
      'Responsive UI/UX design and clean full-stack web engineering tuned for fast loading, strong search visibility, and higher lead conversion.',
    investmentNote: 'Typical fixed-scope range: ₹6,000 – ₹25,000',
    capabilities: ['Custom UI/UX', 'React & Next.js', 'Technical SEO', 'Headless CMS'],
    problems: [
      'Slow, bloated templates that lose mobile visitors before the page finishes loading.',
      'Outdated visual design that weakens credibility when prospects compare you against competitors.',
      'Poor search engine structure, missing metadata, and single-page setups that struggle to rank for individual services.',
      'Websites without clear enquiry paths, validated lead forms, or WhatsApp conversion options.',
    ],
    solutions: [
      'Custom-engineered, responsive layouts tailored around your actual positioning and buyer journey.',
      'Clean semantic HTML5, Core Web Vitals optimization, and structured data wired in from day one.',
      'Multi-page architecture with dedicated service pages and clean internal linking so search engines index every offering.',
      'Integrated lead capture forms, WhatsApp enquiry routing, and analytics attribution.',
    ],
    deliverables: [
      'Custom responsive design across mobile, tablet, and desktop viewports',
      'Production React, Next.js, or modern static web build with clean source code',
      'On-page SEO setup: unique titles, meta descriptions, canonical URLs, XML sitemap, and JSON-LD',
      'Validated contact and enquiry forms with WhatsApp and email routing',
      'Full domain, repository, and hosting handover plus 30 days of post-launch care',
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Conversion Audit',
        detail:
          'We review your current online presence, target customers, and key conversion goals to produce a clear sitemap and fixed-price scope.',
      },
      {
        step: '02',
        title: 'Wireframing & Visual Architecture',
        detail:
          'We design clean, brand-aligned page layouts using real copy—not filler text—so messaging and visual hierarchy work together.',
      },
      {
        step: '03',
        title: 'Engineering & SEO Implementation',
        detail:
          'We develop fast, accessible pages with responsive styling, optimized images, semantic headings, and clean metadata.',
      },
      {
        step: '04',
        title: 'QA Testing, Launch & Aftercare',
        detail:
          'We verify mobile layouts, forms, speed, and indexing readiness before launch, backed by 30 days of included bug fixes.',
      },
    ],
    benefits: [
      'Faster page loads that keep mobile users engaged and support Core Web Vitals.',
      'Clear brand authority that turns cold ad and search clicks into direct enquiries.',
      'Full ownership of your codebase, domain, and assets with zero agency lock-in.',
      'Scalable multi-page foundation ready for future services, case studies, and organic SEO growth.',
    ],
    faqs: [
      {
        question: 'How much does custom website development cost at Sherin Tech Lab?',
        answer:
          'High-converting business websites typically range between ₹6,000 and ₹25,000 depending on page count, custom features, and CMS requirements. You receive a single fixed, itemised quote after your free audit.',
      },
      {
        question: 'How long does it take to launch a new website?',
        answer:
          'Most business websites and multi-page marketing sites launch in 2 to 5 weeks, with weekly live staging previews so you can review progress before launch.',
      },
      {
        question: 'Will my website be SEO-friendly and mobile responsive?',
        answer:
          'Yes. Every build includes mobile-first responsive layouts, clean URLs, unique page titles and descriptions, sitemap.xml, robots.txt, and valid Schema.org structured data.',
      },
    ],
    relatedSlugs: ['ecommerce-development', 'digital-marketing', 'ai-solutions'],
  },
  {
    slug: 'ecommerce-development',
    path: '/services/ecommerce-development',
    index: '02',
    name: 'E-commerce Development',
    shortName: 'E-commerce Development',
    iconName: 'shopping-bag',
    bookingCategory: 'Premium High-Converting Websites',
    tagline: 'E-commerce Website Development',
    heroTitle: 'Online storefronts engineered to',
    heroAccent: 'convert mobile buyers.',
    heroDescription:
      'We build fast, reliable e-commerce stores using Shopify, headless Next.js storefronts, and custom checkout workflows so product browsing and checkout feel effortless on every screen.',
    summary:
      'High-speed Shopify and custom headless e-commerce stores built with intuitive catalog navigation, trusted payment flows, and WhatsApp order support.',
    investmentNote: 'Scoped cleanly after catalog & payment requirements review',
    capabilities: ['Shopify Storefronts', 'Headless Next.js', 'Payment Gateways', 'Catalog SEO'],
    problems: [
      'Slow store themes with heavy scripts that cause mobile shoppers to abandon before reaching checkout.',
      'Confusing product categories, weak mobile filters, and unoptimized product imagery.',
      'High pre-purchase support load from shoppers asking sizing, shipping, or availability questions.',
      'Missing e-commerce tracking events that prevent ad platforms from optimizing for purchases.',
    ],
    solutions: [
      'Lean, speed-optimized storefronts on Shopify or headless Next.js with instant collection browsing.',
      'Clean product pages structured for clarity, fast image rendering, and strong product SEO.',
      'Smooth integration of Indian and international payment gateways, shipping calculators, and order notifications.',
      'Optional WhatsApp AI assistance to answer routine pre-purchase and order-tracking questions automatically.',
    ],
    deliverables: [
      'Custom storefront design covering home, collections, product detail, cart, and checkout flows',
      'Payment gateway, shipping zone, and automated order confirmation integration',
      'Clean category and product URL architecture with SEO-friendly metadata',
      'GA4 e-commerce event tracking and conversion pixel configuration',
      'Admin walkthrough training and 30 days of included post-launch technical support',
    ],
    process: [
      {
        step: '01',
        title: 'Catalog & Funnel Architecture',
        detail:
          'We map your product hierarchy, variants, shipping rules, and checkout friction points into a structured store blueprint.',
      },
      {
        step: '02',
        title: 'Storefront UI & Mobile Experience',
        detail:
          'We design clean collection grids, high-clarity product pages, and thumb-friendly cart interactions built for mobile shoppers.',
      },
      {
        step: '03',
        title: 'Development & Payment Integration',
        detail:
          'We implement the storefront, configure payment gateways and taxes, and connect clean analytics events.',
      },
      {
        step: '04',
        title: 'End-to-End Checkout Testing & Launch',
        detail:
          'We test real checkout scenarios, mobile speed, and automated notifications before going live.',
      },
    ],
    benefits: [
      'Smoother mobile shopping experience that reduces cart abandonment.',
      'Easy catalog and inventory management for your internal team.',
      'Clean product SEO structure that helps collections and items appear in organic search.',
      'Reliable purchase attribution ready for Google Shopping and Meta ad campaigns.',
    ],
    faqs: [
      {
        question: 'Do you build on Shopify or custom code?',
        answer:
          'We build both. For most D2C brands we recommend Shopify for reliable inventory and checkout management, or a custom headless Next.js frontend backed by Shopify Storefront API when bespoke speed and UX are required.',
      },
      {
        question: 'Can you integrate UPI, cards, and international payments?',
        answer:
          'Yes. We integrate standard payment gateways such as Razorpay, Stripe, Cashfree, and Shopify Payments depending on your business region and account setup.',
      },
      {
        question: 'Can you connect WhatsApp order updates or support bots to our store?',
        answer:
          'Yes. We can connect WhatsApp Business workflows to handle product questions, order status checks, and customer handoffs seamlessly.',
      },
    ],
    relatedSlugs: ['web-development', 'digital-marketing', 'business-automation'],
  },
  {
    slug: 'digital-marketing',
    path: '/services/digital-marketing',
    index: '03',
    name: 'Digital Marketing & Growth',
    shortName: 'Digital Marketing',
    iconName: 'megaphone',
    bookingCategory: 'Digital Ads & Performance Marketing',
    tagline: 'Performance Marketing & Search Growth',
    heroTitle: 'Acquisition systems tied to',
    heroAccent: 'real pipeline.',
    heroDescription:
      'We pair Google Ads, Meta Ads, technical SEO, and dedicated conversion landing pages with clean analytics attribution so your marketing budget generates measurable leads for businesses in Mohali, across India, and globally.',
    summary:
      'Google, Meta, and LinkedIn campaigns paired with technical SEO, dedicated landing pages, and clean GA4 conversion attribution.',
    investmentNote: 'Structured transparently around campaign goals after a free funnel audit',
    capabilities: ['Google Ads', 'Meta & LinkedIn Ads', 'Technical SEO', 'GA4 Attribution'],
    problems: [
      'Running paid ads straight to a generic homepage with weak conversion rates and high cost per lead.',
      'Broken or missing conversion tracking that leaves you guessing which campaigns actually generate enquiries.',
      'Inconsistent organic search visibility because of thin pages, missing keywords, and technical SEO gaps.',
      'Agencies reporting vanity clicks and impressions instead of qualified leads and booked calls.',
    ],
    solutions: [
      'Intent-driven Google Search, Meta, and LinkedIn campaigns structured around real buyer demand.',
      'Dedicated conversion landing pages tailored to each ad group and offer.',
      'Accurate GA4, Google Tag Manager, and server-side conversion tracking wired to real form and WhatsApp enquiries.',
      'Foundational on-page and technical SEO improvements that build compounding organic visibility over time.',
    ],
    deliverables: [
      'Full funnel, ad account, and conversion tracking audit before spending budget',
      'Campaign architecture, audience targeting, and clear ad copy across priority channels',
      'Conversion-focused landing page recommendations or custom builds',
      'GA4, conversion event, and UTM attribution setup owned entirely in your accounts',
      'Clear, plain-English performance reviews focused on qualified enquiries and ROI',
    ],
    process: [
      {
        step: '01',
        title: 'Funnel & Attribution Audit',
        detail:
          'We inspect your current website, ad accounts, tracking setup, and search positioning to identify where leads are leaking.',
      },
      {
        step: '02',
        title: 'Tracking & Landing Page Setup',
        detail:
          'Before scaling spend, we fix conversion events and ensure every click lands on a clear, fast, conversion-ready page.',
      },
      {
        step: '03',
        title: 'Campaign Launch & Testing',
        detail:
          'We launch structured Google, Meta, or LinkedIn campaigns and test messaging angles systematically.',
      },
      {
        step: '04',
        title: 'Continuous Optimization',
        detail:
          'We prune wasted spend, double down on high-intent keywords and audiences, and align ad data with real sales feedback.',
      },
    ],
    benefits: [
      'Clear visibility into which channels and keywords generate genuine enquiries.',
      'Full ownership of your Google Ads, Meta Business Manager, and Analytics accounts.',
      'Tighter coordination between engineering, landing pages, and marketing campaigns.',
      'Compounding organic reach paired with immediate paid acquisition.',
    ],
    faqs: [
      {
        question: 'Do we keep ownership of our ad accounts and analytics data?',
        answer:
          'Always. Every Google Ads, Meta Business Manager, Search Console, and GA4 account is set up in your company name so you retain complete data ownership.',
      },
      {
        question: 'Do you work with businesses in Mohali and outside India?',
        answer:
          'Yes. We support growing businesses in Mohali, Chandigarh Tricity, across India, and international startups in the US, UK, UAE, and Europe.',
      },
      {
        question: 'Can you build the landing pages needed for our ad campaigns?',
        answer:
          'Yes. Because we are both a digital engineering and growth team, we design, code, and connect tracking on dedicated landing pages alongside your campaigns.',
      },
    ],
    relatedSlugs: ['web-development', 'ecommerce-development', 'business-automation'],
  },
  {
    slug: 'business-automation',
    path: '/services/business-automation',
    index: '04',
    name: 'Business Automation',
    shortName: 'Business Automation',
    iconName: 'workflow',
    bookingCategory: 'AI Automation & Chatbots',
    tagline: 'Business Process & Workflow Automation',
    heroTitle: 'Eliminate repetitive manual work with',
    heroAccent: 'reliable automation.',
    heroDescription:
      'We connect your website forms, WhatsApp messages, CRM, email, calendars, and invoicing tools into automated workflows so leads receive instant responses and your team focuses on high-value work.',
    summary:
      'End-to-end WhatsApp automation, CRM lead routing, automated follow-ups, invoicing triggers, and cross-tool workflow integrations.',
    investmentNote: 'Typical fixed-scope range: ₹12,000 – ₹40,000 depending on integrations',
    capabilities: ['WhatsApp Workflows', 'CRM Lead Routing', 'Calendar Sync', 'Automated Invoicing'],
    problems: [
      'Warm leads waiting hours for a first reply because enquiries sit unread in email or WhatsApp.',
      'Staff manually copying customer data between website forms, spreadsheets, CRMs, and billing tools.',
      'Missed follow-ups, forgotten appointment reminders, and inconsistent client onboarding steps.',
      'Operational errors caused by disconnected tools and manual data entry.',
    ],
    solutions: [
      'Automated lead capture pipelines that validate, log, and route every new enquiry into your CRM or Slack/WhatsApp instantly.',
      'WhatsApp Business API notifications, booking confirmations, and structured follow-up sequences.',
      'Automated document generation, PDF manifests, invoice triggers, and status synchronization across apps.',
      'Reliable error handling and logging so workflows stay dependable in daily operations.',
    ],
    deliverables: [
      'Workflow audit mapping manual bottlenecks and integration points',
      'Production-tested automation pipelines connecting your CRM, WhatsApp, email, and calendar tools',
      'Clean API webhooks and custom Node.js integration services where off-the-shelf connectors fall short',
      'Fallback alerts and human-handoff safeguards for edge cases',
      'Documentation, team walkthrough video, and 30 days of included post-launch care',
    ],
    process: [
      {
        step: '01',
        title: 'Workflow Bottleneck Mapping',
        detail:
          'We audit how enquiries, bookings, and internal operations flow today and pinpoint the highest-ROI tasks to automate first.',
      },
      {
        step: '02',
        title: 'Integration Architecture',
        detail:
          'We design clean data schemas, API connections, and fallback rules across your existing software stack.',
      },
      {
        step: '03',
        title: 'Build & Staging Validation',
        detail:
          'We build and test every trigger, webhook, and edge case in a safe environment before touching live customer data.',
      },
      {
        step: '04',
        title: 'Production Rollout & Training',
        detail:
          'We deploy cleanly, monitor initial runs, and hand over full documentation and controls to your team.',
      },
    ],
    benefits: [
      'Faster response times to every inbound website and WhatsApp enquiry.',
      'Hours of repetitive copy-paste administration saved every week.',
      'Fewer human data-entry errors across CRM records, bookings, and invoices.',
      'Consistent customer experience even during peak hours or after business hours.',
    ],
    faqs: [
      {
        question: 'Which tools can you connect in a business automation project?',
        answer:
          'We integrate WhatsApp Business API, HubSpot, Pipedrive, Notion, Google Workspace, Google Calendar, Slack, Stripe, Shopify, and custom PostgreSQL or REST/GraphQL backends.',
      },
      {
        question: 'How much do business automation services cost?',
        answer:
          'Business automation workflows and AI integrations typically range between ₹12,000 and ₹40,000 depending on the number of tools and custom logic required. You receive a clear fixed quote before kickoff.',
      },
      {
        question: 'Will automation replace our team or require changing all our software?',
        answer:
          'No. We build around the tools your team already uses so staff stop doing repetitive manual transfers and spend their time closing deals and serving customers.',
      },
    ],
    relatedSlugs: ['ai-solutions', 'custom-software', 'digital-marketing'],
  },
  {
    slug: 'ai-solutions',
    path: '/services/ai-solutions',
    index: '05',
    name: 'AI Integration & AI Solutions',
    shortName: 'AI Solutions',
    iconName: 'bot',
    bookingCategory: 'AI Automation & Chatbots',
    tagline: 'Practical AI Solutions for Businesses',
    heroTitle: 'Guardrailed AI assistants built for',
    heroAccent: 'real customer workflows.',
    heroDescription:
      'We engineer practical AI chatbots, WhatsApp support agents, knowledge-base search (RAG), and lead-qualification systems grounded strictly in your verified business documentation.',
    summary:
      '24/7 WhatsApp and web AI chatbots, verified knowledge-base retrieval (RAG), automated lead qualification, and human-handoff workflows.',
    investmentNote: 'Typical fixed-scope range: ₹12,000 – ₹40,000 depending on integrations',
    capabilities: ['WhatsApp AI Bots', '24/7 Support Agents', 'Verified RAG Search', 'Human Escalation'],
    problems: [
      'After-hours website and WhatsApp enquiries going unanswered until the next morning, losing warm leads.',
      'Support teams answering the same pricing, availability, and policy questions dozens of times daily.',
      'Generic chatbot widgets that hallucinate wrong information or frustrate customers with rigid dead-end menus.',
      'Internal company documents, SOPs, and product specs scattered across folders where staff cannot find answers quickly.',
    ],
    solutions: [
      'Guardrailed AI assistants trained strictly on your verified services, pricing rules, and FAQs.',
      'Direct WhatsApp Business API and website chat deployment with instant lead capture and calendar booking.',
      'Clear escalation rules that hand sensitive, clinical, or complex enquiries directly to a human team member with full conversation context.',
      'Internal RAG knowledge assistants that help staff retrieve accurate answers from company documentation in seconds.',
    ],
    deliverables: [
      'AI use-case scoping, prompt architecture, and strict safety/guardrail specification',
      'Custom web chat widget or WhatsApp Business API AI assistant',
      'Verified knowledge-base indexing (RAG) with easy update workflow',
      'CRM lead logging, booking API connection, and live human-handoff triggers',
      'Testing suite against edge-case questions plus 30 days of post-launch tuning',
    ],
    process: [
      {
        step: '01',
        title: 'Use-Case & Knowledge Audit',
        detail:
          'We review your real customer questions, booking steps, and escalation boundaries to define exactly what the AI should and should not answer.',
      },
      {
        step: '02',
        title: 'Guardrail & Retrieval Engineering',
        detail:
          'We structure your verified business data for accurate retrieval and add strict rules preventing off-topic or fabricated answers.',
      },
      {
        step: '03',
        title: 'Channel & CRM Integration',
        detail:
          'We connect the assistant to WhatsApp Business API, your website, calendar, or CRM with clean handoff routing.',
      },
      {
        step: '04',
        title: 'Evaluation, Launch & Tuning',
        detail:
          'We stress-test real customer scenarios, deploy to production, and refine prompts during your 30-day aftercare window.',
      },
    ],
    benefits: [
      'Instant, helpful responses to routine customer enquiries 24/7—even overnight and on weekends.',
      'Higher lead qualification consistency before a prospect speaks with your sales team.',
      'Reduced repetitive workload for front-desk and support staff.',
      'Safe, controlled AI behavior grounded strictly in verified company information.',
    ],
    faqs: [
      {
        question: 'How do you stop an AI chatbot from making up wrong prices or policies?',
        answer:
          'We use strict retrieval-augmented generation (RAG) grounded in your verified documents along with deterministic guardrail rules. When a question falls outside verified knowledge or needs human judgement, the bot escalates cleanly to your team.',
      },
      {
        question: 'Can you deploy an AI assistant on WhatsApp Business?',
        answer:
          'Yes. We connect directly with WhatsApp Business API so customers can ask questions, qualify their requirements, or request bookings inside WhatsApp.',
      },
      {
        question: 'How long does an AI chatbot or automation system take to build?',
        answer:
          'Most guardrailed AI assistants and WhatsApp integrations ship in 3 to 6 weeks, including staging evaluation and real-conversation testing.',
      },
    ],
    relatedSlugs: ['business-automation', 'custom-software', 'web-development'],
  },
  {
    slug: 'custom-software',
    path: '/services/custom-software',
    index: '06',
    name: 'Custom Software Development',
    shortName: 'Custom Software',
    iconName: 'code',
    bookingCategory: 'Custom Software',
    tagline: 'Tailored Web Apps, CRMs & Portals',
    heroTitle: 'Custom software shaped around',
    heroAccent: 'how you actually run.',
    heroDescription:
      'We engineer lightweight CRMs, internal operations dashboards, dispatch platforms, and client portals tailored to your workflow—replacing fragile spreadsheets and bloated per-seat SaaS subscriptions.',
    summary:
      'Lightweight CRMs, internal operations dashboards, client portals, and clean REST/GraphQL APIs engineered for growing startups and SMBs.',
    investmentNote: 'Typical fixed-scope range: ₹12,000 – ₹40,000+ based on complexity',
    capabilities: ['Lightweight CRMs', 'Ops Dashboards', 'Client Portals', 'REST & GraphQL APIs'],
    problems: [
      'Operations running across ten disconnected spreadsheets where versions conflict and updates get missed.',
      'Paying high monthly per-seat SaaS fees for complex tools where your team only uses 15% of the features.',
      'Lack of real-time visibility between field staff, operations coordinators, and management.',
      'Legacy internal tools that are slow, unmaintainable, or unable to integrate with modern APIs.',
    ],
    solutions: [
      'Focused web applications built with React, TypeScript, Node.js, and PostgreSQL around your exact operational model.',
      'Role-based access permissions so admins, staff, drivers, or clients see only the tools and data relevant to them.',
      'Clean database schemas, automated PDF/report generation, and real-time status tracking.',
      'Maintainable, documented repositories owned 100% by your company.',
    ],
    deliverables: [
      'Technical architecture specification and relational data model',
      'Full-stack web application with authentication and role-based permissions',
      'Clean REST or GraphQL API integrations with third-party billing or messaging tools',
      'Automated exports, dashboards, and mobile-friendly operational views',
      'Complete source code handover, deployment pipeline, and 30 days of bug-fix aftercare',
    ],
    process: [
      {
        step: '01',
        title: 'Operational Discovery & Spec',
        detail:
          'We sit with the people actually doing the work, map every workflow state, and write a clear fixed-scope technical plan.',
      },
      {
        step: '02',
        title: 'UI Prototyping & Data Modelling',
        detail:
          'We design practical screens and PostgreSQL schemas so edge cases are solved before heavy engineering begins.',
      },
      {
        step: '03',
        title: 'Weekly Sprint Engineering',
        detail:
          'We ship working modules every week onto a live staging URL so your team tests real workflows early.',
      },
      {
        step: '04',
        title: 'Deployment, Handover & Aftercare',
        detail:
          'We migrate data cleanly, launch into production, record walkthroughs, and support your team for 30 days post-launch.',
      },
    ],
    benefits: [
      'One reliable source of truth replacing scattered spreadsheets and manual reconciliations.',
      'Zero recurring per-seat licensing bloat as your team grows.',
      'Faster onboarding for new staff thanks to clean, purpose-built screens.',
      'Full intellectual property and repository ownership under your business name.',
    ],
    faqs: [
      {
        question: 'What technology stack do you use for custom software?',
        answer:
          'We build primarily on React, Next.js, TypeScript, Node.js, PostgreSQL, Supabase, and AWS/Cloudflare—widely supported technologies that any senior engineer can maintain long-term.',
      },
      {
        question: 'Who owns the source code once the project is complete?',
        answer:
          'You do. Repositories, cloud accounts, and Figma design files are registered in your company name and handed over cleanly upon completion.',
      },
      {
        question: 'Can you replace our existing spreadsheets without disrupting daily work?',
        answer:
          'Yes. We import your existing spreadsheet data cleanly and roll out the new system in staged steps with recorded team walkthroughs.',
      },
    ],
    relatedSlugs: ['business-automation', 'ai-solutions', 'technology-consulting'],
  },
  {
    slug: 'technology-consulting',
    path: '/services/technology-consulting',
    index: '07',
    name: 'Technology Consulting',
    shortName: 'Tech Consulting',
    iconName: 'compass',
    bookingCategory: 'Custom Software',
    tagline: 'Fractional CTO & Startup Tech Strategy',
    heroTitle: 'Clear technical direction before you',
    heroAccent: 'spend a rupee.',
    heroDescription:
      'We act as your fractional technology partner—helping founders and business owners choose the right architecture, audit existing codebases, plan MVPs, and prioritize digital investments that actually drive growth.',
    summary:
      'Fractional technical leadership, architecture reviews, MVP scoping, vendor/stack audits, and digital transformation roadmaps for founders and SMBs.',
    investmentNote: 'Start with a free 30-minute discovery & technical audit call',
    capabilities: ['MVP Architecture', 'Stack & Code Audits', 'Growth Roadmaps', 'AI Readiness'],
    problems: [
      'Non-technical founders unsure whether to build custom software, use no-code, or adopt off-the-shelf SaaS.',
      'Slow, fragile websites or apps inherited from previous freelancers with no clear path to fix them.',
      'Unclear priorities between rebuilding a website, launching paid ads, or automating internal workflows.',
      'Wasted budget on over-engineered architectures or mismatched tools that do not scale cleanly.',
    ],
    solutions: [
      'Honest, plain-language technical audits evaluating your website, codebase, tracking, and operational stack.',
      'Prioritized build-vs-buy roadmaps showing what to fix now, what to defer, and realistic budget ranges.',
      'Pragmatic MVP scoping so startups launch fast without accumulating crippling technical debt.',
      'Hands-on architectural guidance backed by engineers who build production systems daily.',
    ],
    deliverables: [
      'Written bottleneck assessment covering website, SEO, analytics, automation, and software stack',
      'Recommended system architecture and build-vs-buy decision matrix',
      'Phased implementation roadmap with realistic timelines and fixed-scope estimates',
      'Security, hosting, and performance review (including Cloudflare, DNS, and Core Web Vitals)',
      'Executive walkthrough call with direct Q&A alongside senior engineers',
    ],
    process: [
      {
        step: '01',
        title: 'Context & Goal Alignment',
        detail:
          'We understand your business model, revenue goals, constraints, and existing digital tools.',
      },
      {
        step: '02',
        title: 'Deep Technical Inspection',
        detail:
          'We inspect your website speed, SEO structure, analytics attribution, workflows, and existing code or vendors.',
      },
      {
        step: '03',
        title: 'Written Action Plan',
        detail:
          'We deliver a clear, prioritized roadmap with concrete recommendations—zero jargon and zero unnecessary fluff.',
      },
      {
        step: '04',
        title: 'Execution Support (Optional)',
        detail:
          'Use the roadmap with your internal team or partner with Sherin Tech Lab to execute phase by phase on fixed scope.',
      },
    ],
    benefits: [
      'Avoid costly rewrites and wrong technology choices early in your startup journey.',
      'Make confident build-vs-buy decisions backed by real engineering experience.',
      'Identify the single highest-leverage bottleneck to fix before investing in marketing or software.',
      'Direct, transparent advice without forced long-term retainer commitments.',
    ],
    faqs: [
      {
        question: 'Is the initial technical audit really free?',
        answer:
          'Yes. Our Step 01 discovery audit is a 30-minute call and written breakdown of your highest-leverage bottleneck with zero obligation.',
      },
      {
        question: 'Can you audit an existing website or app built by another developer?',
        answer:
          'Yes. We inspect performance, Core Web Vitals, SEO structure, hosting/Cloudflare setup, and code maintainability, then advise whether to optimize or rebuild cleanly.',
      },
      {
        question: 'Do we have to hire Sherin Tech Lab to build after consulting?',
        answer:
          'Not at all. You own every roadmap and specification we produce and can execute it with your in-house developers or with our engineering team.',
      },
    ],
    relatedSlugs: ['web-development', 'custom-software', 'ai-solutions'],
  },
];

export function getServiceBySlug(slug: string): DetailedService | undefined {
  return DETAILED_SERVICES.find((item) => item.slug === slug);
}

export function getServiceByPath(pathname: string): DetailedService | undefined {
  return DETAILED_SERVICES.find((item) => item.path === pathname);
}
