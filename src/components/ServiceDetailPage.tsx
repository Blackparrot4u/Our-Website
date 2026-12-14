import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  LayoutTemplate,
  Megaphone,
  MessageCircle,
  Plus,
  ShoppingBag,
  Workflow,
} from 'lucide-react';
import type { ServiceCategory } from '../data/agencyData';
import {
  PAGE_SEO,
  SITE_WHATSAPP_URL,
} from '../data/seoConfig';
import {
  DETAILED_SERVICES,
  type DetailedService,
  type ServiceIconKey,
} from '../data/servicesCatalog';
import { AppLink } from '../lib/router';
import { Breadcrumbs } from './Breadcrumbs';
import { PremiumButton } from './PremiumButton';

export function CatalogServiceIcon({
  name,
  className = 'h-5 w-5 text-[#9A681C] dark:text-[#F8DCA6]',
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  switch (name) {
    case 'layout':
      return <LayoutTemplate className={className} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'workflow':
      return <Workflow className={className} />;
    case 'bot':
      return <Bot className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'compass':
      return <Compass className={className} />;
  }
}

interface ServiceDetailPageProps {
  service: DetailedService;
  onBookService: (category: ServiceCategory) => void;
}

export function ServiceDetailPage({ service, onBookService }: ServiceDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const meta = PAGE_SEO[service.path];
  const relatedServices = service.relatedSlugs
    .map((slug) => DETAILED_SERVICES.find((item) => item.slug === slug))
    .filter((item): item is DetailedService => Boolean(item));

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        {/* Service Hero */}
        <section className="max-w-[820px]">
          <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
            {service.index}. {service.tagline}
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.85rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            {service.heroTitle} <span className="serif-accent">{service.heroAccent}</span>
          </h1>
          <p className="mt-5 max-w-[62ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            {service.heroDescription}
          </p>
          <p className="mt-3 text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
            {service.capabilities.join(' · ')} · {service.investmentNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PremiumButton
              variant="solid-glow"
              size="hero"
              onClick={() => onBookService(service.bookingCategory)}
            >
              Get Started — Free Audit
            </PremiumButton>
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.1] bg-white/75 dark:bg-[#101116]/75 px-6 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/35"
            >
              <MessageCircle className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </section>

        {/* Business Problems We Solve & Our Solutions */}
        <section
          aria-labelledby="problems-solutions-heading"
          className="mt-16 sm:mt-20 grid gap-6 md:grid-cols-2"
        >
          <h2 id="problems-solutions-heading" className="sr-only">
            Business Problems and Solutions
          </h2>

          <article className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-9">
            <h2 className="text-[1.45rem] font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]">
              Business problems we solve
            </h2>
            <p className="mt-2 text-sm text-[#5C5852] dark:text-[#98959F]">
              Common bottlenecks holding back startups and growing SMBs before working with us.
            </p>
            <ul className="mt-6 space-y-3.5 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-6">
              {service.problems.map((problem) => (
                <li
                  key={problem}
                  className="text-sm leading-[1.66] text-[#5C5852] dark:text-[#98959F]"
                >
                  <span className="mr-2 font-semibold text-[#9A681C] dark:text-[#E9B25E]" aria-hidden="true">
                    —
                  </span>
                  {problem}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-7 sm:p-9">
            <h2 className="text-[1.45rem] font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]">
              Our engineering solution
            </h2>
            <p className="mt-2 text-sm text-[#5C5852] dark:text-[#98959F]">
              How Sherin Tech Lab designs and builds your {service.name.toLowerCase()} system.
            </p>
            <ul className="mt-6 space-y-3.5 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-6">
              {service.solutions.map((solution) => (
                <li
                  key={solution}
                  className="flex items-start gap-2.5 text-sm leading-[1.66] text-[#141311] dark:text-[#F4F1EA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* Features & Deliverables + Benefits */}
        <section
          aria-labelledby="deliverables-heading"
          className="mt-14 grid gap-10 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
        >
          <div>
            <h2
              id="deliverables-heading"
              className="text-[clamp(1.65rem,3vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Features &amp; deliverables
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
              Every engagement is scoped in writing before work begins so you know exactly what is
              engineered, tested, and handed over in your company name.
            </p>
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-[#EEE8DC] dark:border-[#1A1B21] pb-3.5 text-sm leading-[1.65] text-[#141311] dark:text-[#F4F1EA] last:border-b-0"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-8 self-start">
            <h2 className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Key business benefits
            </h2>
            <ul className="mt-5 space-y-4">
              {service.benefits.map((benefit, idx) => (
                <li key={benefit} className="grid grid-cols-[24px_1fr] gap-3 text-sm leading-[1.62] text-[#5C5852] dark:text-[#98959F]">
                  <span className="font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                    0{idx + 1}
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-5 text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
              {service.investmentNote} · Serving startups &amp; SMBs in Mohali, across India, and
              worldwide.
            </p>
          </div>
        </section>

        {/* Implementation Process */}
        <section
          aria-labelledby="service-process-heading"
          className="mt-16 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14"
        >
          <div className="max-w-[680px]">
            <h2
              id="service-process-heading"
              className="text-[clamp(1.65rem,3vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Our {service.shortName.toLowerCase()} process
            </h2>
            <p className="mt-3 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
              Structured weekly milestones with live staging access and direct communication with
              the engineers building your system.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((stage) => (
              <article
                key={stage.step}
                className="rounded-[22px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-6"
              >
                <span className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                  {stage.step}.
                </span>
                <h3 className="mt-2.5 text-base font-semibold tracking-[-0.02em] text-[#141311] dark:text-[#F4F1EA]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.62] text-[#5C5852] dark:text-[#98959F]">
                  {stage.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Service-Specific FAQs */}
        <section
          aria-labelledby="service-faq-heading"
          className="mt-16 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start"
        >
          <div>
            <h2
              id="service-faq-heading"
              className="text-[clamp(1.65rem,3vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Common questions on {service.shortName.toLowerCase()}
            </h2>
            <p className="mt-3 text-sm leading-[1.66] text-[#5C5852] dark:text-[#98959F]">
              Need more details on pricing or integrations? See our full{' '}
              <AppLink
                to="/faq"
                className="text-[#141311] dark:text-[#F4F1EA] underline decoration-[#9A681C]/45 underline-offset-4 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                FAQ page
              </AppLink>{' '}
              or contact us directly.
            </p>
          </div>

          <div className="border-b border-[#E5DFD3] dark:border-[#1A1B21]">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="border-t border-[#E5DFD3] dark:border-[#1A1B21]">
                  <h3 className="m-0 text-base font-medium">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-5 py-5 text-left text-[0.98rem] font-medium tracking-[-0.015em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#9A681C]/60 dark:border-[#E9B25E]/50 text-[#9A681C] dark:text-[#F8DCA6]'
                            : 'border-[#D8D0C0] dark:border-[#24242C] text-[#7E7970] dark:text-[#98959F]'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] pb-5 pr-8 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Services Internal Linking */}
        <section
          aria-labelledby="related-services-heading"
          className="mt-16 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="related-services-heading"
              className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Explore related services
            </h2>
            <AppLink
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
            >
              <span>View all 7 services</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <AppLink
                key={rel.slug}
                to={rel.path}
                className="group flex flex-col justify-between rounded-[22px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A681C]/45 dark:hover:border-[#E9B25E]/35"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <CatalogServiceIcon name={rel.iconName} />
                    <ArrowUpRight className="h-4 w-4 text-[#7E7970] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#141311] dark:text-[#F4F1EA] group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                    {rel.name}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {rel.summary}
                  </p>
                </div>
              </AppLink>
            ))}
          </div>
        </section>

        {/* Bottom Contact CTA */}
        <section
          aria-labelledby="service-bottom-cta"
          className="mt-16 rounded-[28px] border border-[#E5DFD3] dark:border-[#E9B25E]/20 bg-white dark:bg-gradient-to-b dark:from-[#14151B] dark:to-[#0A0B0E] p-7 sm:p-11"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[54ch]">
              <h2
                id="service-bottom-cta"
                className="text-[clamp(1.6rem,3vw,2.2rem)] font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
              >
                Ready to scope your {service.shortName.toLowerCase()} project?
              </h2>
              <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                Book a free 30-minute technical call or submit a project brief. You receive a
                written plan, realistic timeline, and fixed-price quote within one working day.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <PremiumButton
                variant="solid-glow"
                size="nav"
                onClick={() => onBookService(service.bookingCategory)}
              >
                Book Free Audit
              </PremiumButton>
              <AppLink
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] hover:border-[#9A681C]/50"
              >
                <span>Go to Contact</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
