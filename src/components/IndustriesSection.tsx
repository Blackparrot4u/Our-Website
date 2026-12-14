import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED } from '../data/servicesCatalog';
import { AppLink } from '../lib/router';

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-t border-[#E5DFD3] dark:border-[#1A1B21] py-[clamp(72px,8vw,124px)]"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12"
        >
          <h2
            id="industries-heading"
            className="max-w-[18ch] text-[clamp(2rem,4.3vw,3.3rem)] font-medium tracking-[-0.038em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]"
          >
            Industries we <span className="serif-accent">engineer</span> for.
          </h2>
          <p className="max-w-[44ch] text-[1rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F] md:justify-self-end md:text-right">
            Supporting ambitious startups, entrepreneurs, and small-to-medium businesses in Mohali,
            across India, and internationally.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-[#E5DFD3] dark:border-[#1A1B21] sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_SERVED.map((industry, idx) => (
            <motion.article
              key={industry.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-[#E5DFD3] dark:border-[#1A1B21] py-7"
            >
              <span className="text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                0{idx + 1}.
              </span>
              <h3 className="mt-2.5 text-[1.08rem] font-semibold tracking-[-0.02em] text-[#141311] dark:text-[#F4F1EA]">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-[1.64] text-[#5C5852] dark:text-[#98959F]">
                {industry.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#5C5852] dark:text-[#98959F]">
            Building in another sector? Our engineering stack adapts cleanly to your business model.
          </p>
          <AppLink
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:text-[#141311] dark:hover:text-[#E9B25E]"
          >
            <span>Explore all 7 services</span>
            <ArrowRight className="h-4 w-4" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
