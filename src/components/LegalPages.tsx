import {
  PAGE_SEO,
  SITE_EMAIL,
  SITE_LASTMOD,
  SITE_NAME,
  SITE_URL,
} from '../data/seoConfig';
import { AppLink } from '../lib/router';
import { Breadcrumbs } from './Breadcrumbs';

export function PrivacyPolicyPage() {
  const meta = PAGE_SEO['/privacy-policy'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[#141311] dark:text-[#F4F1EA]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
          Effective date: {SITE_LASTMOD} · {SITE_NAME} ({SITE_URL})
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-8 text-sm leading-[1.76] text-[#5C5852] dark:text-[#98959F]">
          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project brief, schedule a discovery call, subscribe to our monthly
              growth teardown, or message {SITE_NAME} via email or WhatsApp, we collect only the
              information you voluntarily provide—such as your name, work email address, website
              URL, selected service area, preferred call window, and project notes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use your submitted information exclusively to respond to your business enquiry,
              conduct your requested technical audit, prepare written project scopes and quotes,
              communicate about active engagements, or deliver our monthly teardown if you opted in.
              We do not sell, rent, or trade your personal contact details to third-party brokers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              3. Local Browser Preferences &amp; Infrastructure
            </h2>
            <p className="mt-2">
              Our website stores your display theme preference (light or dark mode) locally in your
              browser via <code>localStorage</code>. Our website is served via Cloudflare edge
              infrastructure, which processes standard technical request logs (such as IP address
              and user-agent headers) for network security, DDoS protection, and reliable delivery.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              4. Third-Party Links &amp; Messaging
            </h2>
            <p className="mt-2">
              Links to external platforms such as WhatsApp and Instagram are governed by those
              platforms&apos; respective privacy policies once you leave {SITE_URL}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              5. Data Retention, Access &amp; Deletion
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your enquiry or newsletter
              records at any time by emailing{' '}
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="text-[#141311] dark:text-[#F4F1EA] underline decoration-[#9A681C]/45 underline-offset-4"
              >
                {SITE_EMAIL}
              </a>
              . We respond to privacy requests promptly.
            </p>
          </section>

          <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-6 text-xs">
            <AppLink
              to="/terms-and-conditions"
              className="font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
            >
              Read our Terms and Conditions →
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TermsAndConditionsPage() {
  const meta = PAGE_SEO['/terms-and-conditions'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[#141311] dark:text-[#F4F1EA]">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
          Last updated: {SITE_LASTMOD} · {SITE_NAME} ({SITE_URL})
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-8 text-sm leading-[1.76] text-[#5C5852] dark:text-[#98959F]">
          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using {SITE_URL}, you agree to these Terms and Conditions. All custom
              engineering, website development, AI automation, software, and digital marketing
              projects are further governed by the written scope and itemised quote agreed upon
              before project kickoff.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              2. Project Quotes, Scope &amp; Pricing
            </h2>
            <p className="mt-2">
              Indicative pricing ranges listed on this website (such as ₹6,000–₹25,000 for websites
              and ₹12,000–₹40,000 for automation and custom software) serve as general guidance.
              Final project pricing and timelines are confirmed in a written fixed-scope proposal
              following your discovery audit. Additional features requested outside the approved
              scope are quoted separately in writing before work begins.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              3. Client Ownership of Deliverables
            </h2>
            <p className="mt-2">
              Upon full settlement of agreed project invoices, clients receive full ownership of
              their custom source code repositories, registered domains, design files, and
              associated ad or analytics accounts configured for their engagement, excluding
              standard open-source libraries governed by their respective licenses.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              4. Post-Launch Aftercare
            </h2>
            <p className="mt-2">
              Completed engineering builds include 30 calendar days of complimentary bug-fix care
              covering defects directly attributable to our implementation. New feature additions,
              third-party API pricing changes, or external hosting outages are outside complimentary
              bug-fix coverage.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
              5. Website Intellectual Property &amp; Contact
            </h2>
            <p className="mt-2">
              The Sherin Tech Lab name, logo, original copy, and design assets on {SITE_URL} remain
              the property of {SITE_NAME}. Questions regarding these terms may be sent to{' '}
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="text-[#141311] dark:text-[#F4F1EA] underline decoration-[#9A681C]/45 underline-offset-4"
              >
                {SITE_EMAIL}
              </a>
              .
            </p>
          </section>

          <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-6 text-xs">
            <AppLink
              to="/privacy-policy"
              className="font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
            >
              Read our Privacy Policy →
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}
