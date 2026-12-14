import { DETAILED_SERVICES, type DetailedService } from './servicesCatalog';

export const SITE_URL = 'https://sherintech.cv';
export const SITE_NAME = 'Sherin Tech Lab';
export const SITE_TAGLINE = 'Digital Engineering & Business Growth Agency';
export const SITE_EMAIL = 'info.sherintechlab@gmail.com';
export const SITE_PHONE = '+91-9472401306';
export const SITE_PHONE_DISPLAY = '+91 94724 01306';
export const SITE_WHATSAPP_URL =
  'https://wa.me/919472401306?text=Hi%20Sherin%20Tech%20Lab%2C%20I%27d%20like%20to%20discuss%20a%20project.';
export const SITE_INSTAGRAM_URL = 'https://www.instagram.com/sherintechlab/';
export const SITE_LOGO_URL = `${SITE_URL}/assets/sherin-logo-light.png`;
export const SITE_OG_IMAGE_URL = `${SITE_URL}/assets/og-sherin-tech-lab.png`;
export const SITE_LASTMOD = '2026-12-14';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/services/web-development'
  | '/services/ecommerce-development'
  | '/services/digital-marketing'
  | '/services/business-automation'
  | '/services/ai-solutions'
  | '/services/custom-software'
  | '/services/technology-consulting'
  | '/process'
  | '/work'
  | '/faq'
  | '/contact'
  | '/privacy-policy'
  | '/terms-and-conditions';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoMeta {
  path: RoutePath;
  navLabel: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  h1: string;
  breadcrumbs: BreadcrumbItem[];
  priority: string;
  changefreq: string;
}

export const PAGE_SEO: Record<RoutePath, PageSeoMeta> = {
  '/': {
    path: '/',
    navLabel: 'Home',
    title: 'Sherin Tech Lab — Digital Engineering & Growth Agency',
    description:
      'Sherin Tech Lab builds custom websites, e-commerce stores, AI solutions, business automation, and digital marketing systems for startups and SMBs.',
    ogTitle: 'Sherin Tech Lab — Digital Engineering & Business Growth Agency',
    ogDescription:
      'Custom website development, e-commerce, digital marketing, AI solutions, business automation, and custom software for startups and growing businesses.',
    h1: 'Where Intelligence Meets Innovation',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    priority: '1.0',
    changefreq: 'weekly',
  },
  '/about': {
    path: '/about',
    navLabel: 'About Us',
    title: 'About Us — Digital Engineering Agency | Sherin Tech Lab',
    description:
      'Meet Sherin Tech Lab: a digital engineering and growth agency helping startups and SMBs in Mohali, India, and worldwide build modern web and AI systems.',
    ogTitle: 'About Sherin Tech Lab — Your Fractional Tech & Growth Partner',
    ogDescription:
      'Our story, mission, engineering approach, and four client commitments: fixed scope, full ownership, direct engineer access, and 30 days of aftercare.',
    h1: 'Your Fractional Tech & Growth Department',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/services': {
    path: '/services',
    navLabel: 'Services',
    title: 'Services — Web, AI & Growth Solutions | Sherin Tech Lab',
    description:
      'Explore all 7 Sherin Tech Lab services: website development, e-commerce, digital marketing, business automation, AI solutions, custom software & consulting.',
    ogTitle: 'Digital Engineering, AI & Growth Services | Sherin Tech Lab',
    ogDescription:
      'End-to-end website development, e-commerce, digital marketing, WhatsApp & workflow automation, AI chatbots, custom software, and technology consulting.',
    h1: 'Digital Engineering & Business Growth Services',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    priority: '0.95',
    changefreq: 'monthly',
  },
  '/services/web-development': {
    path: '/services/web-development',
    navLabel: 'Website Development',
    title: 'Website Development Services | Sherin Tech Lab',
    description:
      'Custom website development services for startups and SMBs in Mohali, India & globally. Fast, SEO-ready React & Next.js sites with fixed INR quotes.',
    ogTitle: 'Custom Website Development Services | Sherin Tech Lab',
    ogDescription:
      'Mobile-first, SEO-optimized custom websites engineered for speed and conversion. Fixed-scope quotes starting ₹6,000–₹25,000.',
    h1: 'High-converting websites built for speed & clarity.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Website Development', path: '/services/web-development' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/services/ecommerce-development': {
    path: '/services/ecommerce-development',
    navLabel: 'E-commerce Development',
    title: 'E-commerce Website Development | Sherin Tech Lab',
    description:
      'Fast Shopify and headless Next.js e-commerce website development built for mobile checkout conversion, clean product SEO, and payment integrations.',
    ogTitle: 'E-commerce Website Development | Sherin Tech Lab',
    ogDescription:
      'High-speed online storefronts with seamless mobile checkout, payment gateways, catalog SEO, and WhatsApp support workflows.',
    h1: 'Online storefronts engineered to convert mobile buyers.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'E-commerce Development', path: '/services/ecommerce-development' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/services/digital-marketing': {
    path: '/services/digital-marketing',
    navLabel: 'Digital Marketing & Growth',
    title: 'Digital Marketing & Growth Agency | Sherin Tech Lab',
    description:
      'Performance digital marketing agency serving Mohali, India & global startups. Google Ads, Meta Ads, technical SEO, landing pages, and GA4 attribution.',
    ogTitle: 'Digital Marketing & Performance Growth | Sherin Tech Lab',
    ogDescription:
      'Intent-driven Google Ads, Meta campaigns, technical SEO, and conversion landing pages tied directly to measurable pipeline.',
    h1: 'Acquisition systems tied to real pipeline.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Digital Marketing & Growth', path: '/services/digital-marketing' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/services/business-automation': {
    path: '/services/business-automation',
    navLabel: 'Business Automation',
    title: 'Business Automation Services | Sherin Tech Lab',
    description:
      'Business automation services connecting WhatsApp, CRM lead routing, calendars, and invoicing workflows. Fixed-scope automation from ₹12,000–₹40,000.',
    ogTitle: 'Business Process & Workflow Automation | Sherin Tech Lab',
    ogDescription:
      'Automate lead follow-ups, WhatsApp enquiries, CRM updates, and internal workflows to eliminate manual copy-paste work.',
    h1: 'Eliminate repetitive manual work with reliable automation.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Business Automation', path: '/services/business-automation' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/services/ai-solutions': {
    path: '/services/ai-solutions',
    navLabel: 'AI Integration & AI Solutions',
    title: 'AI Solutions & Chatbot Development | Sherin Tech Lab',
    description:
      'Practical AI solutions for businesses: guardrailed WhatsApp AI chatbots, 24/7 support agents, RAG knowledge search, and CRM lead qualification.',
    ogTitle: 'AI Integration & Custom AI Solutions | Sherin Tech Lab',
    ogDescription:
      'Guardrailed WhatsApp and website AI assistants grounded in verified business data with seamless human escalation.',
    h1: 'Guardrailed AI assistants built for real customer workflows.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI Integration & AI Solutions', path: '/services/ai-solutions' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
  },
  '/services/custom-software': {
    path: '/services/custom-software',
    navLabel: 'Custom Software Development',
    title: 'Custom Software Development | Sherin Tech Lab',
    description:
      'Custom software development for startups and SMBs: lightweight CRMs, operations dashboards, client portals, and REST/GraphQL APIs you fully own.',
    ogTitle: 'Custom Software, CRMs & Internal Portals | Sherin Tech Lab',
    ogDescription:
      'Replace fragile spreadsheets and bloated SaaS fees with tailored React, Node.js, and PostgreSQL business software.',
    h1: 'Custom software shaped around how you actually run.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Custom Software Development', path: '/services/custom-software' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/services/technology-consulting': {
    path: '/services/technology-consulting',
    navLabel: 'Technology Consulting',
    title: 'Startup Technology Consulting | Sherin Tech Lab',
    description:
      'Fractional CTO and startup technology consulting: architecture reviews, MVP scoping, codebase audits, and practical digital growth roadmaps.',
    ogTitle: 'Technology Consulting & Startup Advisory | Sherin Tech Lab',
    ogDescription:
      'Honest technical audits, build-vs-buy strategy, and phased execution roadmaps before committing engineering budget.',
    h1: 'Clear technical direction before you spend a rupee.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Technology Consulting', path: '/services/technology-consulting' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/process': {
    path: '/process',
    navLabel: 'Our Process',
    title: 'Our Process — Audit, Build & Scale | Sherin Tech Lab',
    description:
      'See how Sherin Tech Lab delivers websites, AI automation, and custom software in three clear stages: Free Audit, Build & Automate, and Scale & Optimize.',
    ogTitle: 'How Sherin Tech Lab Builds & Scales Digital Systems',
    ogDescription:
      'Fixed-scope quotes, weekly staging demos, full code ownership, and 30 days of included post-launch engineering care.',
    h1: 'A Process Built to Remove Surprises',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Process', path: '/process' },
    ],
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/work': {
    path: '/work',
    navLabel: 'Our Work',
    title: 'Our Work — Case Studies & Builds | Sherin Tech Lab',
    description:
      'Inspect websites, custom dispatch software, and WhatsApp AI automation engineered by Sherin Tech Lab, including technical stacks and architecture.',
    ogTitle: 'Selected Engineering Work & Case Studies | Sherin Tech Lab',
    ogDescription:
      'Review real architecture choices across headless e-commerce storefronts, custom operations software, and 24/7 WhatsApp AI assistants.',
    h1: 'Production Engineering Work & Technical Case Studies',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/work' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  '/faq': {
    path: '/faq',
    navLabel: 'FAQ',
    title: 'FAQ — Pricing, Timelines & AI Bots | Sherin Tech Lab',
    description:
      'Answers on Sherin Tech Lab website pricing (₹6,000–₹25,000), AI automation costs (₹12,000–₹40,000), delivery timelines, and WhatsApp integrations.',
    ogTitle: 'Frequently Asked Questions | Sherin Tech Lab',
    ogDescription:
      'Clear answers on project pricing in INR, delivery timelines, WhatsApp & CRM AI integrations, international startup collaboration, and post-launch care.',
    h1: 'Frequently Asked Questions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    priority: '0.75',
    changefreq: 'monthly',
  },
  '/contact': {
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact Us — Book a Free Audit | Sherin Tech Lab',
    description:
      'Contact Sherin Tech Lab for a free website, AI automation, or growth audit. Submit a project brief, email our engineers, or message us on WhatsApp.',
    ogTitle: 'Contact Sherin Tech Lab — Request a Free Technical Audit',
    ogDescription:
      'Share your website, automation, or growth bottleneck and receive a written scope, realistic timeline, and fixed-price quote within one working day.',
    h1: 'Tell Us What Is Slowing You Down',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    priority: '0.85',
    changefreq: 'monthly',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy | Sherin Tech Lab',
    description:
      'Read the Privacy Policy for Sherin Tech Lab (sherintech.cv), detailing how we collect, handle, and protect enquiry and newsletter information.',
    ogTitle: 'Privacy Policy | Sherin Tech Lab',
    ogDescription:
      'How Sherin Tech Lab collects, uses, and safeguards contact form, discovery call, and newsletter information.',
    h1: 'Privacy Policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    priority: '0.4',
    changefreq: 'yearly',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    navLabel: 'Terms & Conditions',
    title: 'Terms and Conditions | Sherin Tech Lab',
    description:
      'Review the Terms and Conditions governing website usage, project scoping, intellectual property ownership, and services at Sherin Tech Lab.',
    ogTitle: 'Terms and Conditions | Sherin Tech Lab',
    ogDescription:
      'Terms governing website access, project quotes, client deliverable ownership, and post-launch care at Sherin Tech Lab.',
    h1: 'Terms and Conditions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ],
    priority: '0.4',
    changefreq: 'yearly',
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found (404) | Sherin Tech Lab',
  description:
    'The page you are looking for could not be found on Sherin Tech Lab. Explore our services, about page, or contact our engineering team.',
  h1: 'Page Not Found',
};

export const INDEXABLE_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/services/web-development',
  '/services/ecommerce-development',
  '/services/digital-marketing',
  '/services/business-automation',
  '/services/ai-solutions',
  '/services/custom-software',
  '/services/technology-consulting',
  '/process',
  '/work',
  '/faq',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function isKnownRoute(pathname: string): pathname is RoutePath {
  return (INDEXABLE_ROUTES as string[]).includes(normalizePathname(pathname));
}

export function getCanonicalUrl(path: string): string {
  const normalized = normalizePathname(path);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: SITE_LOGO_URL,
      width: 285,
      height: 148,
    },
    image: SITE_OG_IMAGE_URL,
    description:
      'Sherin Tech Lab is a Digital Engineering and Business Growth Agency helping startups, entrepreneurs, and small-to-medium businesses grow through websites, e-commerce, digital marketing, AI solutions, custom software, and business automation.',
    slogan: SITE_TAGLINE,
    email: SITE_EMAIL,
    areaServed: ['Mohali', 'India', 'Worldwide'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE_EMAIL,
        telephone: SITE_PHONE,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: [SITE_INSTAGRAM_URL],
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: PAGE_SEO['/'].description,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildServiceCatalogSchema() {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/services#catalog`,
    serviceType: 'Digital Engineering, Web Development, AI Solutions & Growth Marketing',
    name: 'Sherin Tech Lab Digital Engineering & Business Growth Services',
    url: `${SITE_URL}/services`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    description:
      'End-to-end website development, e-commerce storefronts, digital marketing, business automation, AI solutions, custom software, and technology consulting.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Sherin Tech Lab Services',
      itemListElement: DETAILED_SERVICES.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.name,
          url: `${SITE_URL}${svc.path}`,
          description: svc.summary,
        },
      })),
    },
  };
}

export function buildSingleServiceSchema(service: DetailedService) {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}${service.path}#service`,
    name: service.name,
    serviceType: service.tagline,
    url: `${SITE_URL}${service.path}`,
    description: service.heroDescription,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: ['Mohali', 'India', 'Worldwide'],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildPageJsonLd(
  path: RoutePath,
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  const meta = PAGE_SEO[path];
  const matchedService = DETAILED_SERVICES.find((item) => item.path === path);

  const webPageType =
    path === '/contact'
      ? 'ContactPage'
      : path === '/about'
        ? 'AboutPage'
        : 'WebPage';

  const graph: Record<string, unknown>[] = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    {
      '@type': webPageType,
      '@id': `${getCanonicalUrl(path)}#webpage`,
      url: getCanonicalUrl(path),
      name: meta.title,
      description: meta.description,
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      about: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en',
    },
  ];

  if (meta.breadcrumbs.length > 1) {
    graph.push(buildBreadcrumbSchema(meta.breadcrumbs));
  }

  if (path === '/' || path === '/services') {
    graph.push(buildServiceCatalogSchema());
  }

  if (matchedService) {
    graph.push(buildSingleServiceSchema(matchedService));
    if (matchedService.faqs.length > 0) {
      graph.push(buildFaqSchema(matchedService.faqs));
    }
  } else if (path === '/' || path === '/faq') {
    graph.push(buildFaqSchema(faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
