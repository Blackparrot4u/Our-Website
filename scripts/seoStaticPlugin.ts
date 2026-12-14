import fs from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import {
  CASE_STUDIES,
  COMMITMENTS,
  FAQS,
  PROCESS_STEPS,
  TRUST_PLATFORMS,
} from '../src/data/agencyData';
import {
  INDEXABLE_ROUTES,
  NOT_FOUND_SEO,
  PAGE_SEO,
  SITE_EMAIL,
  SITE_INSTAGRAM_URL,
  SITE_LASTMOD,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_PHONE_DISPLAY,
  SITE_TAGLINE,
  SITE_URL,
  SITE_WHATSAPP_URL,
  buildPageJsonLd,
  getCanonicalUrl,
  type RoutePath,
} from '../src/data/seoConfig';
import {
  DETAILED_SERVICES,
  INDUSTRIES_SERVED,
  getServiceByPath,
  type DetailedService,
} from '../src/data/servicesCatalog';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

function renderSharedHeader(): string {
  return `
<header aria-label="Primary Navigation" class="border-b border-[#E5DFD3] bg-[#FAF7F2]">
  <div class="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8 lg:px-10">
    <a href="/" aria-label="Sherin Tech Lab — Home">
      <img src="/assets/sherin-logo-light.png" alt="Sherin Tech Lab logo" width="285" height="148" class="h-10 w-auto object-contain" />
    </a>
    <nav aria-label="Main navigation" class="flex flex-wrap items-center gap-5 text-sm font-medium text-[#5C5852]">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/services">Services</a>
      <a href="/contact">Contact</a>
    </nav>
  </div>
</header>`;
}

function renderSharedFooter(): string {
  const serviceLinks = DETAILED_SERVICES.map(
    (svc) => `<a href="${escapeHtml(svc.path)}">${escapeHtml(svc.name)}</a>`,
  ).join(' · ');

  return `
<footer class="border-t border-[#E5DFD3] bg-[#FAF7F2] py-12 text-sm text-[#5C5852]">
  <div class="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-10">
    <p class="font-semibold text-[#141311]">${escapeHtml(SITE_NAME)} — ${escapeHtml(SITE_TAGLINE)}</p>
    <p class="mt-2">Email: <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a> · WhatsApp: <a href="${escapeHtml(SITE_WHATSAPP_URL)}">${escapeHtml(SITE_PHONE_DISPLAY)}</a> · Instagram: <a href="${escapeHtml(SITE_INSTAGRAM_URL)}">@sherintechlab</a></p>
    <nav aria-label="Services navigation" class="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs">
      <a href="/services">All Services</a> · ${serviceLinks}
    </nav>
    <nav aria-label="Footer navigation" class="mt-3 flex flex-wrap gap-4 text-xs">
      <a href="/">Home</a>
      <a href="/about">About Us</a>
      <a href="/process">Our Process</a>
      <a href="/work">Selected Work</a>
      <a href="/faq">FAQ</a>
      <a href="/contact">Contact Us</a>
      <a href="/privacy-policy">Privacy Policy</a>
      <a href="/terms-and-conditions">Terms &amp; Conditions</a>
    </nav>
  </div>
</footer>`;
}

function renderBreadcrumbsHtml(route: RoutePath): string {
  const crumbs = PAGE_SEO[route].breadcrumbs;
  if (crumbs.length <= 1) return '';
  const items = crumbs
    .map((crumb, idx) =>
      idx === crumbs.length - 1
        ? `<li><span aria-current="page">${escapeHtml(crumb.name)}</span></li>`
        : `<li><a href="${escapeHtml(crumb.path)}">${escapeHtml(crumb.name)}</a> /</li>`,
    )
    .join('');
  return `<nav aria-label="Breadcrumb" class="mb-6 text-xs text-[#7E7970]"><ol class="flex flex-wrap gap-2">${items}</ol></nav>`;
}

function renderServiceDetailBodyHtml(service: DetailedService): string {
  const related = DETAILED_SERVICES.filter((item) =>
    service.relatedSlugs.includes(item.slug),
  );

  const problemsHtml = service.problems
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const solutionsHtml = service.solutions
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const deliverablesHtml = service.deliverables
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const benefitsHtml = service.benefits
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('');
  const processHtml = service.process
    .map(
      (step) => `
      <article class="border-t border-[#E5DFD3] py-4">
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(step.step)}. ${escapeHtml(step.title)}</h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(step.detail)}</p>
      </article>`,
    )
    .join('');
  const faqsHtml = service.faqs
    .map(
      (faq) => `
      <div class="border-t border-[#E5DFD3] py-4">
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(faq.question)}</h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(faq.answer)}</p>
      </div>`,
    )
    .join('');
  const relatedHtml = related
    .map(
      (item) => `
      <article class="rounded-xl border border-[#E5DFD3] bg-white p-5">
        <h3 class="text-base font-semibold text-[#141311]"><a href="${escapeHtml(item.path)}">${escapeHtml(item.name)}</a></h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(item.summary)}</p>
      </article>`,
    )
    .join('');

  return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml(service.path)}
  <p class="text-xs font-medium text-[#7E7970]">${escapeHtml(service.name)} · ${escapeHtml(service.investmentNote)}</p>
  <h1 class="mt-3 text-4xl font-medium text-[#141311]">${escapeHtml(service.heroTitle)}</h1>
  <p class="mt-4 max-w-[64ch] text-base text-[#5C5852]">${escapeHtml(service.heroDescription)}</p>
  <p class="mt-5 text-sm"><a href="/contact">Get a Fixed-Scope Quote</a> · <a href="${escapeHtml(SITE_WHATSAPP_URL)}">Chat on WhatsApp</a></p>

  <section class="mt-12 grid gap-8 md:grid-cols-2">
    <div>
      <h2 class="text-2xl font-medium text-[#141311]">Problems we solve</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 text-sm text-[#5C5852]">${problemsHtml}</ul>
    </div>
    <div>
      <h2 class="text-2xl font-medium text-[#141311]">Our solution</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 text-sm text-[#5C5852]">${solutionsHtml}</ul>
    </div>
  </section>

  <section class="mt-12 grid gap-8 md:grid-cols-2">
    <div>
      <h2 class="text-2xl font-medium text-[#141311]">What is included</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 text-sm text-[#5C5852]">${deliverablesHtml}</ul>
    </div>
    <div>
      <h2 class="text-2xl font-medium text-[#141311]">Key business benefits</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 text-sm text-[#5C5852]">${benefitsHtml}</ul>
    </div>
  </section>

  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">How we deliver ${escapeHtml(service.name)}</h2>
    <div class="mt-4 grid gap-6 md:grid-cols-2">${processHtml}</div>
  </section>

  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">Frequently Asked Questions</h2>
    <div class="mt-4">${faqsHtml}</div>
  </section>

  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">Related services</h2>
    <div class="mt-4 grid gap-4 md:grid-cols-3">${relatedHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;
}

function renderRouteBodyHtml(route: RoutePath): string {
  const matchedService = getServiceByPath(route);
  if (matchedService) {
    return renderServiceDetailBodyHtml(matchedService);
  }

  const allServicesCardsHtml = DETAILED_SERVICES.map(
    (s) => `
      <article class="rounded-2xl border border-[#E5DFD3] bg-white p-6">
        <h3 class="text-lg font-semibold text-[#141311]"><a href="${escapeHtml(s.path)}">${escapeHtml(s.name)}</a></h3>
        <p class="mt-1 text-xs font-medium text-[#9A681C]">${escapeHtml(s.tagline)} · ${escapeHtml(s.investmentNote)}</p>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(s.summary)}</p>
        <p class="mt-3 text-xs"><a href="${escapeHtml(s.path)}">Explore ${escapeHtml(s.shortName)} →</a></p>
      </article>`,
  ).join('');

  const processHtml = PROCESS_STEPS.map(
    (step) => `
      <article class="border-t border-[#E5DFD3] py-6">
        <h3 class="text-lg font-semibold text-[#141311]">${escapeHtml(step.number)}. ${escapeHtml(step.title)}</h3>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(step.summary)}</p>
        <p class="mt-2 text-xs text-[#7E7970]">${escapeHtml(step.meta)}</p>
      </article>`,
  ).join('');

  const workHtml = CASE_STUDIES.map(
    (study) => `
      <article class="border-b border-[#E5DFD3] py-6">
        <h3 class="text-lg font-semibold text-[#141311]">${escapeHtml(study.client)} — ${escapeHtml(study.kind)}</h3>
        <p class="mt-1 text-xs font-semibold text-[#9A681C]">${escapeHtml(study.metric)}</p>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(study.summary)}</p>
        <p class="mt-2 text-sm text-[#5C5852]"><strong>Challenge:</strong> ${escapeHtml(study.challenge)}</p>
        <p class="mt-1 text-sm text-[#5C5852]"><strong>Solution:</strong> ${escapeHtml(study.solution)}</p>
        <p class="mt-2 text-xs text-[#7E7970]">Stack: ${escapeHtml(study.stack.join(' · '))}</p>
      </article>`,
  ).join('');

  const commitmentsHtml = COMMITMENTS.map(
    (c) => `
      <div>
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(c.title)}</h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(c.description)}</p>
      </div>`,
  ).join('');

  const industriesHtml = INDUSTRIES_SERVED.map(
    (ind) => `
      <article class="border-b border-[#E5DFD3] py-4">
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(ind.name)}</h3>
        <p class="mt-1 text-sm text-[#5C5852]">${escapeHtml(ind.description)}</p>
      </article>`,
  ).join('');

  const faqsHtml = FAQS.map(
    (f) => `
      <div class="border-t border-[#E5DFD3] py-5">
        <h3 class="text-base font-semibold text-[#141311]">${escapeHtml(f.question)}</h3>
        <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(f.answer)}</p>
      </div>`,
  ).join('');

  switch (route) {
    case '/':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  <section class="text-center">
    <p class="text-xs font-medium text-[#7E7970]">Sherin Tech Lab · Digital Engineering &amp; Business Growth Agency</p>
    <h1 class="mt-4 text-4xl font-medium text-[#141311]">Where Intelligence Meets Innovation</h1>
    <p class="mx-auto mt-4 max-w-[58ch] text-base text-[#5C5852]">We engineer fast websites, e-commerce stores, AI solutions, business automation, and digital marketing systems that help startups and SMBs scale.</p>
    <p class="mt-6"><a href="/contact">Get Started</a> · <a href="/services">Explore Services</a></p>
  </section>
  <section aria-label="Services Overview" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Seven services built to scale your business.</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">${allServicesCardsHtml}</div>
    <p class="mt-4"><a href="/services">View all services &amp; detailed scopes</a></p>
  </section>
  <section aria-label="Our Working Process" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">A process built to remove surprises.</h2>
    <div class="mt-4">${processHtml}</div>
    <p class="mt-4"><a href="/process">Learn more about our 3-stage delivery process</a></p>
  </section>
  <section aria-label="Selected Work" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Work that had to hold up in production.</h2>
    <div class="mt-4">${workHtml}</div>
  </section>
  <section aria-label="Why Choose Sherin Tech Lab" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Why businesses choose Sherin Tech Lab.</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
  <section aria-label="Industries We Serve" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Industries we engineer for.</h2>
    <div class="mt-4 grid gap-6 md:grid-cols-3">${industriesHtml}</div>
  </section>
  <section aria-label="Frequently Asked Questions" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Questions worth asking.</h2>
    <div class="mt-4">${faqsHtml}</div>
  </section>
  <section aria-label="Contact Sherin Tech Lab" class="mt-16">
    <h2 class="text-2xl font-medium text-[#141311]">Tell us what is slowing you down.</h2>
    <p class="mt-2 text-sm text-[#5C5852]">Email <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a> or message us on WhatsApp at ${escapeHtml(SITE_PHONE_DISPLAY)} for a written scope and fixed quote within one working day.</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/services':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/services')}
  <h1 class="text-4xl font-medium text-[#141311]">Digital Engineering &amp; Business Growth Services</h1>
  <p class="mt-4 max-w-[64ch] text-base text-[#5C5852]">Sherin Tech Lab delivers seven specialized technology and growth services for startups and SMBs—from custom websites (₹6,000–₹25,000) and e-commerce storefronts to AI solutions, business automation, and custom software (₹12,000–₹40,000).</p>
  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">All Seven Services</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2">${allServicesCardsHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/about':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/about')}
  <h1 class="text-4xl font-medium text-[#141311]">Your Fractional Tech &amp; Growth Department</h1>
  <p class="mt-4 max-w-[64ch] text-base text-[#5C5852]">Sherin Tech Lab is a Digital Engineering and Business Growth Agency helping startups, entrepreneurs, and small-to-medium businesses in Mohali, across India, and globally build websites, AI solutions, business automation, and digital marketing systems.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Our Story</h2>
    <p class="mt-2 text-sm text-[#5C5852]">We built Sherin Tech Lab to close the gap between disconnected web designers, slow agencies, and expensive enterprise consultancies—giving founders direct access to engineers who connect clean code to real customer acquisition.</p>
  </section>
  <section class="mt-10 grid gap-6 md:grid-cols-2">
    <div>
      <h2 class="text-xl font-medium text-[#141311]">Our Mission</h2>
      <p class="mt-2 text-sm text-[#5C5852]">Make high-grade web engineering, practical AI automation, and measurable digital growth accessible to ambitious startups and SMBs through transparent, fixed-scope execution.</p>
    </div>
    <div>
      <h2 class="text-xl font-medium text-[#141311]">Our Vision</h2>
      <p class="mt-2 text-sm text-[#5C5852]">Become the long-term fractional technology partner for growth-stage businesses—where every website, workflow, and campaign compounds reliably over time.</p>
    </div>
  </section>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Our Values &amp; Four Commitments</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Technology Stack</h2>
    <p class="mt-2 text-sm text-[#5C5852]">${escapeHtml(TRUST_PLATFORMS.join(' · '))}</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/process':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/process')}
  <h1 class="text-4xl font-medium text-[#141311]">A Process Built to Remove Surprises</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">From your initial free audit to automated production launch, Sherin Tech Lab delivers on fixed scope, weekly live staging demos, and 30 days of included post-launch care.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Three Delivery Stages</h2>
    <div class="mt-4">${processHtml}</div>
  </section>
  <section class="mt-12">
    <h2 class="text-2xl font-medium text-[#141311]">Backed by our four commitments</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-4">${commitmentsHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/work':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/work')}
  <h1 class="text-4xl font-medium text-[#141311]">Production Engineering Work &amp; Technical Case Studies</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Inspect how Sherin Tech Lab engineers high-speed headless storefronts, custom internal operations software, and guardrailed WhatsApp AI automation systems.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Selected Builds</h2>
    <div class="mt-4">${workHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/faq':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/faq')}
  <h1 class="text-4xl font-medium text-[#141311]">Frequently Asked Questions</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Clear answers on website development pricing in INR, AI automation and custom software costs, timelines, WhatsApp &amp; CRM integrations, and post-launch care.</p>
  <section class="mt-10">
    <h2 class="text-2xl font-medium text-[#141311]">Questions worth asking</h2>
    <div class="mt-4">${faqsHtml}</div>
  </section>
</main>
${renderSharedFooter()}`;

    case '/contact':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/contact')}
  <h1 class="text-4xl font-medium text-[#141311]">Tell Us What Is Slowing You Down</h1>
  <p class="mt-4 max-w-[60ch] text-base text-[#5C5852]">Contact Sherin Tech Lab for a free technical audit, written project scope, and fixed-price quote within one working day.</p>
  <section class="mt-8 space-y-2 text-sm text-[#5C5852]">
    <h2 class="text-xl font-medium text-[#141311]">Direct Contact Channels</h2>
    <p>Email: <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a></p>
    <p>WhatsApp: <a href="${escapeHtml(SITE_WHATSAPP_URL)}">${escapeHtml(SITE_PHONE_DISPLAY)}</a></p>
    <p>Instagram: <a href="${escapeHtml(SITE_INSTAGRAM_URL)}">@sherintechlab</a></p>
  </section>
  <section class="mt-10 space-y-2 text-sm text-[#5C5852]">
    <h2 class="text-xl font-medium text-[#141311]">Business Enquiry Process</h2>
    <p>1. Share your goal via our project brief form or WhatsApp.</p>
    <p>2. Receive a written technical scope, milestone timeline, and fixed quote within one working day.</p>
    <p>3. Kick off with weekly live staging previews and 30 days of included post-launch support.</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/privacy-policy':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[820px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/privacy-policy')}
  <h1 class="text-4xl font-medium text-[#141311]">Privacy Policy</h1>
  <p class="mt-2 text-xs text-[#7E7970]">Effective date: ${escapeHtml(SITE_LASTMOD)} · ${escapeHtml(SITE_NAME)} (${escapeHtml(SITE_URL)})</p>
  <section class="mt-8 space-y-4 text-sm text-[#5C5852]">
    <h2 class="text-lg font-semibold text-[#141311]">1. Information We Collect</h2>
    <p>When you submit a project brief, schedule a discovery call, subscribe to our newsletter, or contact Sherin Tech Lab via email or WhatsApp, we collect only the information you voluntarily provide.</p>
    <h2 class="text-lg font-semibold text-[#141311]">2. How We Use Your Information</h2>
    <p>We use submitted details strictly to respond to your enquiry, prepare technical scopes and quotes, deliver active engagements, or send opted-in updates. We never sell or trade contact details.</p>
    <h2 class="text-lg font-semibold text-[#141311]">3. Data Requests &amp; Contact</h2>
    <p>To request access, correction, or deletion of your records, email <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a>.</p>
  </section>
</main>
${renderSharedFooter()}`;

    case '/terms-and-conditions':
      return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[820px] px-5 py-16 sm:px-8 lg:px-10">
  ${renderBreadcrumbsHtml('/terms-and-conditions')}
  <h1 class="text-4xl font-medium text-[#141311]">Terms and Conditions</h1>
  <p class="mt-2 text-xs text-[#7E7970]">Effective date: ${escapeHtml(SITE_LASTMOD)} · ${escapeHtml(SITE_NAME)} (${escapeHtml(SITE_URL)})</p>
  <section class="mt-8 space-y-4 text-sm text-[#5C5852]">
    <h2 class="text-lg font-semibold text-[#141311]">1. Scope &amp; Quotes</h2>
    <p>All projects at Sherin Tech Lab are governed by a written Statement of Work confirming deliverables, timelines, and fixed pricing before work begins.</p>
    <h2 class="text-lg font-semibold text-[#141311]">2. Client Ownership</h2>
    <p>Upon final payment, clients receive full ownership of custom source code, repository assets, domains, and cloud accounts created specifically for their engagement.</p>
    <h2 class="text-lg font-semibold text-[#141311]">3. Contact</h2>
    <p>Questions about these terms can be sent to <a href="mailto:${escapeHtml(SITE_EMAIL)}">${escapeHtml(SITE_EMAIL)}</a>.</p>
  </section>
</main>
${renderSharedFooter()}`;

    default:
      return renderNotFoundBodyHtml();
  }
}

function renderNotFoundBodyHtml(): string {
  return `
${renderSharedHeader()}
<main id="main-content" class="mx-auto max-w-[680px] px-5 py-24 text-center">
  <p class="text-xs font-semibold uppercase text-[#9A681C]">Error 404</p>
  <h1 class="mt-3 text-4xl font-medium text-[#141311]">This page could not be found.</h1>
  <p class="mt-4 text-base text-[#5C5852]">The link may have moved or been mistyped. Explore Sherin Tech Lab's main pages below.</p>
  <nav aria-label="Helpful links" class="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium text-[#5C5852]">
    <a href="/">Home</a>
    <a href="/about">About Us</a>
    <a href="/services">Services</a>
    <a href="/work">Selected Work</a>
    <a href="/contact">Contact Us</a>
  </nav>
</main>
${renderSharedFooter()}`;
}

function injectHeadMetadata(
  baseHtml: string,
  options: {
    title: string;
    description: string;
    robots: string;
    canonicalUrl: string | null;
    ogTitle?: string;
    ogDescription?: string;
    jsonLd?: Record<string, unknown> | null;
    rootHtml: string;
  },
): string {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta\s+name="description"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="robots"[^>]*>/gi, '');
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '');
  html = html.replace(/<script\s+id="stl-jsonld"[^>]*>[\s\S]*?<\/script>/gi, '');

  const headTags = [
    `<title>${escapeHtml(options.title)}</title>`,
    `<meta name="description" content="${escapeHtml(options.description)}" />`,
    `<meta name="robots" content="${escapeHtml(options.robots)}" />`,
    options.canonicalUrl
      ? `<link rel="canonical" href="${escapeHtml(options.canonicalUrl)}" />`
      : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    options.canonicalUrl
      ? `<meta property="og:url" content="${escapeHtml(options.canonicalUrl)}" />`
      : '',
    `<meta property="og:title" content="${escapeHtml(options.ogTitle ?? options.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(options.ogDescription ?? options.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(SITE_OG_IMAGE_URL)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Sherin Tech Lab — Digital Engineering &amp; Business Growth Agency" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(options.ogTitle ?? options.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(options.ogDescription ?? options.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(SITE_OG_IMAGE_URL)}" />`,
    `<meta name="twitter:image:alt" content="Sherin Tech Lab — Digital Engineering &amp; Business Growth Agency" />`,
    options.jsonLd
      ? `<script id="stl-jsonld" type="application/ld+json">${escapeJsonLd(options.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${options.rootHtml}</div>`);
  return html;
}

export function seoStaticPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'sherin-seo-static-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    async closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexHtmlPath = path.join(distRoot, 'index.html');
      const baseHtml = await fs.readFile(indexHtmlPath, 'utf8');

      for (const route of INDEXABLE_ROUTES) {
        const meta = PAGE_SEO[route];
        const canonicalUrl = getCanonicalUrl(route);
        const jsonLd = buildPageJsonLd(route, FAQS);
        const rendered = injectHeadMetadata(baseHtml, {
          title: meta.title,
          description: meta.description,
          robots: 'index, follow, max-image-preview:large, max-snippet:-1',
          canonicalUrl,
          ogTitle: meta.ogTitle,
          ogDescription: meta.ogDescription,
          jsonLd,
          rootHtml: renderRouteBodyHtml(route),
        });

        if (route === '/') {
          await fs.writeFile(indexHtmlPath, rendered, 'utf8');
        } else {
          const targetDir = path.join(distRoot, route.slice(1));
          await fs.mkdir(targetDir, { recursive: true });
          await fs.writeFile(path.join(targetDir, 'index.html'), rendered, 'utf8');
        }
      }

      const notFoundHtml = injectHeadMetadata(baseHtml, {
        title: NOT_FOUND_SEO.title,
        description: NOT_FOUND_SEO.description,
        robots: 'noindex, follow',
        canonicalUrl: null,
        jsonLd: null,
        rootHtml: renderNotFoundBodyHtml(),
      });
      await fs.writeFile(path.join(distRoot, '404.html'), notFoundHtml, 'utf8');
    },
  };
}
