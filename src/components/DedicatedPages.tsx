import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Instagram,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CASE_STUDIES,
  COMMITMENTS,
  FAQS,
  PROCESS_STEPS,
  TRUST_PLATFORMS,
  type CaseStudy,
  type CommitmentItem,
  type ServiceCategory,
} from '../data/agencyData';
import {
  PAGE_SEO,
  SITE_EMAIL,
  SITE_INSTAGRAM_URL,
  SITE_PHONE_DISPLAY,
  SITE_WHATSAPP_URL,
} from '../data/seoConfig';
import { DETAILED_SERVICES, INDUSTRIES_SERVED } from '../data/servicesCatalog';
import { AppLink } from '../lib/router';
import { Breadcrumbs } from './Breadcrumbs';
import { ContactSection } from './ContactSection';
import { FaqSection } from './FaqSection';
import { PremiumButton } from './PremiumButton';
import { CatalogServiceIcon } from './ServiceDetailPage';

function CommitmentIcon({ name }: { name: CommitmentItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#9A681C] dark:text-[#E9B25E]';
  switch (name) {
    case 'check':
      return <CheckCircle2 className={cls} />;
    case 'lock':
      return <Lock className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export function ServicesPage({
  onSelectService,
  onBookAudit,
}: {
  onSelectService: (category: ServiceCategory) => void;
  onBookAudit: () => void;
}) {
  const meta = PAGE_SEO['/services'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[780px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            Sherin Tech Lab · Digital Engineering &amp; Business Growth
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Digital engineering &amp; <span className="serif-accent">growth systems</span> built to
            scale.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Explore our seven dedicated services for startups, entrepreneurs, and small-to-medium
            businesses across Mohali, India, and worldwide—from custom website development and
            e-commerce storefronts to AI solutions, business automation, and performance marketing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PremiumButton variant="solid-glow" size="hero" onClick={onBookAudit}>
              Get Started — Free Audit
            </PremiumButton>
            <AppLink
              to="/contact"
              className="inline-flex h-[54px] items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.1] bg-white/75 dark:bg-[#101116]/75 px-6 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/35"
            >
              <span>Request a Fixed Quote</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>
        </div>

        <section aria-labelledby="all-services-heading" className="mt-16 sm:mt-20">
          <h2
            id="all-services-heading"
            className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
          >
            Seven specialized digital engineering &amp; growth services
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DETAILED_SERVICES.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="bento-card-border flex flex-col justify-between rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-7 sm:p-8 shadow-[0_12px_32px_-24px_rgba(20,19,17,0.16)] dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#9A681C]/25 dark:border-[#E9B25E]/25 bg-gradient-to-br from-[#E9B25E]/20 to-[#E9B25E]/5">
                      <CatalogServiceIcon name={service.iconName} />
                    </div>
                    <span className="text-xs font-semibold tabular-nums tracking-[0.06em] text-[#7E7970] dark:text-[#6E6B76]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[1.35rem] font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
                    <AppLink
                      to={service.path}
                      className="transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                    >
                      {service.name}
                    </AppLink>
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-[#5C5852] dark:text-[#98959F]">
                    {service.heroDescription}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141311] dark:text-[#F4F1EA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-5">
                  <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                    {service.capabilities.join(' · ')}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]">
                    {service.investmentNote}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <AppLink
                      to={service.path}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:text-[#141311] dark:hover:text-[#E9B25E]"
                    >
                      <span>View {service.shortName} details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.bookingCategory)}
                      className="text-xs font-medium text-[#5C5852] dark:text-[#98959F] hover:text-[#141311] dark:hover:text-[#F4F1EA] cursor-pointer"
                    >
                      Request quote
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="services-next-steps"
          className="mt-16 rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="services-next-steps"
                className="text-2xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
              >
                Not sure which system to build first?
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                Start with a zero-obligation free audit. We inspect your website, customer funnel,
                and manual workflows and recommend the highest-leverage fix first.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppLink
                to="/services/technology-consulting"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] hover:border-[#9A681C]/50"
              >
                <span>Technology Consulting</span>
              </AppLink>
              <AppLink
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141311] dark:bg-[#E9B25E] px-5 text-xs font-semibold text-[#FAF7F2] dark:text-[#1B1305]"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function AboutPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/about'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        {/* Company Intro */}
        <section className="max-w-[800px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            About Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Your Fractional Tech &amp; <span className="serif-accent">Growth Department</span>.
          </h1>
          <p className="mt-5 max-w-[64ch] text-[1.04rem] leading-[1.72] text-[#5C5852] dark:text-[#98959F]">
            Sherin Tech Lab is a Digital Engineering and Business Growth Agency helping startups,
            entrepreneurs, and small-to-medium businesses in Mohali, across India, and worldwide
            grow through modern websites, e-commerce storefronts, digital marketing, AI solutions,
            custom software, and business automation.
          </p>
        </section>

        {/* Our Story + Mission & Vision */}
        <section
          aria-labelledby="about-story-heading"
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          <article className="rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-8">
            <h2
              id="about-story-heading"
              className="text-xl font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Our story
            </h2>
            <p className="mt-3 text-sm leading-[1.72] text-[#5C5852] dark:text-[#98959F]">
              Founders and small business owners frequently run into the same frustrating gap: web
              designers deliver slow pages that do not convert, marketers run ads without clean
              attribution, and operations teams stay stuck copying leads between WhatsApp and
              spreadsheets. Sherin Tech Lab was created to unify engineering, AI automation, and
              performance growth under one practical, accountable partner.
            </p>
          </article>

          <div className="grid gap-6">
            <article className="rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#141311] dark:text-[#F4F1EA]">
                Our mission
              </h2>
              <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                Give ambitious startups and small-to-medium businesses direct access to clean
                engineering, practical AI automation, and measurable growth systems—quoted at fixed
                scope with zero hourly billing surprises.
              </p>
            </article>

            <article className="rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#141311] dark:text-[#F4F1EA]">
                Our vision
              </h2>
              <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                Become the long-term digital engineering partner founders trust whenever they need
                to launch a new product, streamline operations, or turn online presence into a
                dependable revenue channel.
              </p>
            </article>
          </div>
        </section>

        {/* Our Approach to Solving Business Problems */}
        <section
          aria-labelledby="about-approach-heading"
          className="mt-14 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14"
        >
          <div className="max-w-[680px]">
            <h2
              id="about-approach-heading"
              className="text-[clamp(1.65rem,3vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Our approach to solving business problems
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
              Every business bottleneck is different. We start by diagnosing what is actually
              costing you leads or team hours before recommending code, automation, or ad spend.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="rounded-[22px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-6 sm:p-7"
              >
                <span className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                  {step.number}.
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.66] text-[#5C5852] dark:text-[#98959F]">
                  {step.summary}
                </p>
                <p className="mt-3 text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                  {step.meta}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Company Values (Four Commitments) */}
        <section aria-labelledby="about-values-heading" className="mt-14">
          <div className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#121318] dark:to-[#0A0B0E] p-7 sm:p-11">
            <h2
              id="about-values-heading"
              className="text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Our core values &amp; client commitments
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <CommitmentIcon name={item.iconName} />
                  <h3 className="text-[0.98rem] font-semibold text-[#141311] dark:text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="text-[0.89rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How Our Team Works + Technology Stack */}
        <section
          aria-labelledby="about-team-heading"
          className="mt-14 grid gap-8 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14 md:grid-cols-2"
        >
          <div>
            <h2
              id="about-team-heading"
              className="text-xl font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Direct engineering collaboration
            </h2>
            <p className="mt-3 text-sm leading-[1.72] text-[#5C5852] dark:text-[#98959F]">
              When you partner with Sherin Tech Lab, you work directly with the engineers and growth
              builders designing your website, automating your workflows, and shipping your code. No
              layers of account managers translating technical requirements—every enquiry receives a
              direct engineering response within one working day.
            </p>
            <p className="mt-3 text-sm leading-[1.72] text-[#5C5852] dark:text-[#98959F]">
              We work remotely with founders and SMBs across Mohali, Chandigarh Tricity, India, the
              US, UK, UAE, and Europe, maintaining reliable live overlap for weekly sprint demos.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Production technology stack
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
              We build on proven, widely supported frameworks and cloud platforms so your internal
              team can scale and maintain everything cleanly:
            </p>
            <p className="mt-4 text-sm font-medium leading-[1.85] text-[#141311] dark:text-[#F4F1EA]">
              {TRUST_PLATFORMS.join(' · ')}
            </p>
            <p className="mt-4 text-xs text-[#7E7970] dark:text-[#98959F]">
              Serving industries including {INDUSTRIES_SERVED.slice(0, 4).map((i) => i.name).join(', ')}, and more.
            </p>
          </div>
        </section>

        {/* CTA to Work With Us */}
        <section
          aria-labelledby="about-cta-heading"
          className="mt-16 rounded-[28px] border border-[#E5DFD3] dark:border-[#E9B25E]/20 bg-white dark:bg-gradient-to-b dark:from-[#14151B] dark:to-[#0A0B0E] p-7 sm:p-11"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[54ch]">
              <h2
                id="about-cta-heading"
                className="text-[clamp(1.6rem,3vw,2.2rem)] font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
              >
                Ready to build with Sherin Tech Lab?
              </h2>
              <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                Book a free 30-minute discovery call or explore our seven specialized services to
                see how we can help your business grow.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
                Get Started
              </PremiumButton>
              <AppLink
                to="/services"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ProcessPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/process'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            How We Deliver · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            A process built to remove <span className="serif-accent">surprises</span>.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            From your initial technical audit to automated production launch, every engagement runs
            on fixed scope, weekly live staging demos, direct engineer communication, and full
            client ownership.
          </p>
        </div>

        <section aria-labelledby="three-stages-heading" className="mt-14 sm:mt-16">
          <h2 id="three-stages-heading" className="sr-only">
            Three Delivery Stages
          </h2>
          <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21]">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="grid grid-cols-1 gap-5 border-b border-[#E5DFD3] dark:border-[#1A1B21] py-9 md:grid-cols-[96px_1fr_240px] md:items-start md:gap-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[#9A681C]/35 dark:border-[#E9B25E]/35 bg-white dark:bg-white/[0.03] text-sm font-semibold tabular-nums text-[#9A681C] dark:text-[#F8DCA6]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
                    {step.summary}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#7E7970] dark:text-[#98959F] md:text-right md:pt-2">
                  {step.meta}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-commitments-heading" className="mt-16">
          <div className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#121318] dark:to-[#0A0B0E] p-7 sm:p-11">
            <h2
              id="process-commitments-heading"
              className="text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Backed by our four commitments
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <CommitmentIcon name={item.iconName} />
                  <h3 className="text-[0.98rem] font-semibold text-[#141311] dark:text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="text-[0.89rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-7">
              <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
                Start With Step 01: Free Audit
              </PremiumButton>
              <AppLink
                to="/faq"
                className="text-sm font-medium text-[#5C5852] dark:text-[#98959F] underline decoration-[#9A681C]/40 underline-offset-4 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                Read pricing &amp; timeline FAQs
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function WorkPage({
  onOpenCaseStudy,
  onBookAudit,
}: {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onBookAudit: () => void;
}) {
  const meta = PAGE_SEO['/work'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            Selected Engineering Work · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Work that had to <span className="serif-accent">hold up</span> in production.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Explore how we approach high-speed headless e-commerce storefronts, custom internal
            operations software, and guardrailed WhatsApp AI automation systems.
          </p>
        </div>

        <section aria-labelledby="case-studies-list-heading" className="mt-14 space-y-6">
          <h2 id="case-studies-list-heading" className="sr-only">
            Featured Engineering Case Studies
          </h2>
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-7 sm:p-9 shadow-[0_12px_32px_-24px_rgba(20,19,17,0.16)] dark:shadow-none"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                    {study.kind}
                  </p>
                  <h3 className="mt-1 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]">
                    {study.client}
                  </h3>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                    {study.metric}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#9A681C]/35 dark:border-[#E9B25E]/35 px-4 py-2 text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] transition-colors hover:bg-[#E9B25E]/15 cursor-pointer"
                >
                  <span>Full Technical Breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.03em] text-[#9A681C] dark:text-[#F8DCA6]">
                    The Bottleneck
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.03em] text-[#9A681C] dark:text-[#F8DCA6]">
                    What We Engineered
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-5">
                <p className="text-xs text-[#7E7970] dark:text-[#98959F]">
                  Stack:{' '}
                  <span className="font-medium text-[#141311] dark:text-[#F4F1EA]">
                    {study.stack.join(' · ')}
                  </span>
                </p>
                <AppLink
                  to="/services"
                  className="text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
                >
                  Explore related services →
                </AppLink>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Planning a website, AI workflow, or custom system?
            </h2>
            <p className="mt-1 text-sm text-[#5C5852] dark:text-[#98959F]">
              Book a free 30-minute technical discovery call to scope your exact architecture.
            </p>
          </div>
          <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
            Get Started
          </PremiumButton>
        </div>
      </div>
    </div>
  );
}

export function FaqPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/faq'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-12">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            Frequently Asked Questions · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Clear answers before we <span className="serif-accent">write a line</span> of code.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Transparent answers on website development pricing in INR, AI automation and custom
            software budgets, delivery timelines, WhatsApp Business API integrations, and
            post-launch engineering support.
          </p>
        </div>
      </div>

      <FaqSection isDedicatedPage />

      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Have a specific technical question?
            </h2>
            <p className="mt-1 text-sm text-[#5C5852] dark:text-[#98959F]">
              Send your project details or schedule a 30-minute technical audit call.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
              Get Started
            </PremiumButton>
            <AppLink
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]"
            >
              <span>Go to Contact Page</span>
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/contact'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-12">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 mb-12">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[780px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            Contact Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Start with a free <span className="serif-accent">technical audit</span>.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Reach our engineering team directly by submitting a project brief below, scheduling a
            30-minute discovery call, or messaging us on WhatsApp or email. We reply within one
            working day with a written scope and fixed-price quote.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
              Schedule 30-Min Discovery Call
            </PremiumButton>
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#9A681C]/40 dark:border-[#E9B25E]/35 bg-white/80 dark:bg-white/[0.04] px-5 text-xs font-semibold text-[#141311] dark:text-[#F8DCA6] transition-colors hover:border-[#9A681C] dark:hover:border-[#E9B25E]"
            >
              <MessageCircle className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>WhatsApp Enquiry ({SITE_PHONE_DISPLAY})</span>
            </a>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
            >
              <Mail className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>{SITE_EMAIL}</span>
            </a>
            <a
              href={SITE_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
            >
              <Instagram className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>@sherintechlab</span>
            </a>
          </div>
        </div>
      </div>

      <ContactSection />

      {/* Clear Business Enquiry Process */}
      <section
        aria-labelledby="enquiry-process-heading"
        className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 pb-8"
      >
        <h2
          id="enquiry-process-heading"
          className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]"
        >
          What happens after you reach out
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3 text-sm text-[#5C5852] dark:text-[#98959F]">
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-6">
            <p className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
              01. Brief &amp; Context Review
            </p>
            <p className="mt-2 leading-relaxed">
              Our engineers review your website, workflow bottleneck, or project brief directly—no
              automated sales scripts.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-6">
            <p className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
              02. 30-Minute Technical Call
            </p>
            <p className="mt-2 leading-relaxed">
              We walk through recommended architecture, integrations, and timelines with zero
              pressure or obligation.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-6">
            <p className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
              03. Written Scope &amp; Fixed Quote
            </p>
            <p className="mt-2 leading-relaxed">
              Within one working day you receive one clear, itemised quote—websites ₹6,000–₹25,000
              and automation/software ₹12,000–₹40,000.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage({ onBookAudit }: { onBookAudit: () => void }) {
  return (
    <div className="pt-[clamp(124px,14vw,176px)] pb-[clamp(88px,10vw,136px)] text-center">
      <div className="mx-auto w-full max-w-[680px] px-5 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#9A681C] dark:text-[#E9B25E]">
          Error 404
        </p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-medium tracking-[-0.04em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA]">
          This page could not be <span className="serif-accent">found</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-base leading-relaxed text-[#5C5852] dark:text-[#98959F]">
          The link may have moved or been mistyped. Explore Sherin Tech Lab&apos;s main pages below
          or book a free technical audit directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <AppLink
            to="/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141311] dark:bg-[#E9B25E] px-6 text-sm font-semibold text-[#FAF7F2] dark:text-[#1B1305]"
          >
            <span>Return to Home</span>
          </AppLink>
          <PremiumButton variant="underline-fill" size="nav" onClick={onBookAudit}>
            Get Started
          </PremiumButton>
        </div>

        <nav
          aria-label="Helpful site links"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-7 text-sm font-medium text-[#5C5852] dark:text-[#98959F]"
        >
          <AppLink to="/" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Home
          </AppLink>
          <AppLink to="/about" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            About
          </AppLink>
          <AppLink to="/services" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Services
          </AppLink>
          <AppLink to="/contact" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Contact
          </AppLink>
          <AppLink to="/faq" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            FAQ
          </AppLink>
        </nav>
      </div>
    </div>
  );
}

export { FAQS };
