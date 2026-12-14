import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { normalizePathname, SITE_EMAIL } from '../data/seoConfig';
import { DETAILED_SERVICES } from '../data/servicesCatalog';
import { AppLink, useRouter } from '../lib/router';
import { CatalogServiceIcon } from './ServiceDetailPage';
import { PremiumButton } from './PremiumButton';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBookAudit: () => void;
}

export function Navbar({ theme, onToggleTheme, onBookAudit }: NavbarProps) {
  const { pathname } = useRouter();
  const currentPath = normalizePathname(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 16);

    if (mobileOpen || servicesOpen) {
      setHidden(false);
      return;
    }

    if (latest > previous && latest > 84) {
      setHidden(true);
    } else if (latest < previous || latest <= 48) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  function openServicesMenu() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  }

  function scheduleClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  }

  function cancelClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  const showBorder = scrolled || servicesOpen;
  const isServicesActive =
    currentPath === '/services' || currentPath.startsWith('/services/');

  const navLinkClass = (isActive: boolean) =>
    `inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-full transition-colors duration-200 ${
      isActive
        ? 'text-[#141311] dark:text-[#F8DCA6] bg-[#141311]/[0.05] dark:bg-white/[0.06]'
        : 'text-[#5C5852] dark:text-[#98959F] hover:text-[#141311] dark:hover:text-[#F4F1EA]'
    }`;

  return (
    <>
      <motion.div
        ref={navContainerRef}
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: '-100%', opacity: 0 },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={scheduleClose}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          servicesOpen
            ? 'bg-[#FAF7F2]/98 dark:bg-[#0B0C10]/98 backdrop-blur-2xl'
            : scrolled
              ? 'bg-[#FAF7F2]/88 dark:bg-[#08080A]/88 backdrop-blur-xl'
              : 'bg-[#FAF7F2]/75 dark:bg-[#08080A]/75 backdrop-blur-md'
        } ${
          showBorder
            ? 'border-b border-[#E5DFD3] dark:border-[#1A1B21] shadow-[0_12px_32px_-20px_rgba(20,19,17,0.12)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]'
            : 'border-b border-transparent'
        }`}
      >
        <header
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 md:h-[72px] w-full max-w-[1180px] items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8 lg:px-10"
        >
          {/* Zone 1: Brand Logo */}
          <AppLink
            to="/"
            onClick={() => setServicesOpen(false)}
            className="flex items-center whitespace-nowrap shrink-0 group py-1"
            aria-label="Sherin Tech Lab — Home"
          >
            <img
              src="/assets/sherin-logo-light.png"
              alt="Sherin Tech Lab logo"
              width={285}
              height={148}
              decoding="async"
              referrerPolicy="no-referrer"
              className="block dark:hidden h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <img
              src="/assets/sherin-logo-dark.png"
              alt="Sherin Tech Lab logo"
              width={285}
              height={148}
              decoding="async"
              referrerPolicy="no-referrer"
              className="hidden dark:block h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </AppLink>

          {/* Zone 2: Clean Single-Line Nav Links (Home | About | Services dropdown | Contact) */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2"
            aria-label="Main navigation"
          >
            <AppLink
              to="/"
              onMouseEnter={() => setServicesOpen(false)}
              onClick={() => setServicesOpen(false)}
              aria-current={currentPath === '/' ? 'page' : undefined}
              className={navLinkClass(currentPath === '/')}
            >
              Home
            </AppLink>

            <AppLink
              to="/about"
              onMouseEnter={() => setServicesOpen(false)}
              onClick={() => setServicesOpen(false)}
              aria-current={currentPath === '/about' ? 'page' : undefined}
              className={navLinkClass(currentPath === '/about')}
            >
              About
            </AppLink>

            <div className="relative flex items-center" onMouseEnter={openServicesMenu}>
              <AppLink
                to="/services"
                onClick={() => setServicesOpen(false)}
                aria-current={currentPath === '/services' ? 'page' : undefined}
                aria-expanded={servicesOpen}
                className={navLinkClass(isServicesActive || servicesOpen)}
              >
                <span>Services</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </AppLink>
            </div>

            <AppLink
              to="/contact"
              onMouseEnter={() => setServicesOpen(false)}
              onClick={() => setServicesOpen(false)}
              aria-current={currentPath === '/contact' ? 'page' : undefined}
              className={navLinkClass(currentPath === '/contact')}
            >
              Contact
            </AppLink>
          </nav>

          {/* Zone 3: Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
              }
              title={
                theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
              }
              className="grid h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#5C5852] dark:text-[#F8DCA6] transition-all duration-200 hover:border-[#9A681C]/45 dark:hover:border-[#E9B25E]/40 hover:text-[#141311] dark:hover:text-white cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <PremiumButton
              variant="underline-fill"
              size="nav"
              onClick={() => {
                setServicesOpen(false);
                onBookAudit();
              }}
            >
              Get Started
            </PremiumButton>

            <button
              type="button"
              onClick={() => {
                setServicesOpen(false);
                setMobileOpen(true);
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="grid md:hidden h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:bg-white dark:hover:bg-white/[0.08] cursor-pointer"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        {/* Smooth Unfolding Architectural Services Mega-Dropdown (All 7 Services) */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              key="services-dropdown"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden md:block border-t border-[#E5DFD3]/75 dark:border-[#1A1B21]"
            >
              <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[0.72fr_1.28fr] gap-10 px-5 sm:px-8 lg:px-10 py-8">
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                      Digital Engineering &amp; Business Growth
                    </p>
                    <h3 className="mt-2 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] leading-snug">
                      Seven specialized services under one roof
                    </h3>
                    <p className="mt-2.5 max-w-[32ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                      Explore dedicated service scopes for websites, e-commerce, AI solutions,
                      automation, custom software, marketing, and advisory.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <AppLink
                      to="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] bg-white dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/40"
                    >
                      <span>View all services</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </AppLink>
                    <AppLink
                      to="/work"
                      onClick={() => setServicesOpen(false)}
                      className="text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
                    >
                      See selected work →
                    </AppLink>
                  </div>
                </div>

                <div>
                  <p className="mb-2 px-3 text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                    Dedicated Service Pages
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DETAILED_SERVICES.map((service) => {
                      const activeItem = currentPath === service.path;
                      return (
                        <AppLink
                          key={service.slug}
                          to={service.path}
                          onClick={() => setServicesOpen(false)}
                          className={`group flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors ${
                            activeItem
                              ? 'bg-[#141311]/[0.05] dark:bg-white/[0.06]'
                              : 'hover:bg-[#141311]/[0.04] dark:hover:bg-white/[0.05]'
                          }`}
                        >
                          <span className="flex items-start gap-2.5">
                            <span className="mt-0.5 shrink-0">
                              <CatalogServiceIcon
                                name={service.iconName}
                                className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]"
                              />
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-[#141311] dark:text-[#F4F1EA] group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                                {service.shortName}
                              </span>
                              <span className="block text-xs text-[#7E7970] dark:text-[#98959F]">
                                {service.tagline}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7E7970] opacity-0 transition-all group-hover:opacity-100 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]" />
                        </AppLink>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[70] overflow-y-auto bg-[#FAF7F2]/98 dark:bg-[#060608]/98 backdrop-blur-2xl transition-colors"
          >
            <div className="mx-auto flex min-h-full w-full max-w-[560px] flex-col px-6 pt-7 pb-10">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={
                      theme === 'light'
                        ? 'Switch to dark mode'
                        : 'Switch to light mode'
                    }
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.12] bg-white/80 dark:bg-white/[0.05] text-[#9A681C] dark:text-[#F8DCA6] cursor-pointer"
                  >
                    {theme === 'light' ? (
                      <Moon className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                  </button>
                  <img
                    src="/assets/sherin-logo-light.png"
                    alt="Sherin Tech Lab logo"
                    width={285}
                    height={148}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block dark:hidden h-9 w-auto object-contain"
                  />
                  <img
                    src="/assets/sherin-logo-dark.png"
                    alt="Sherin Tech Lab logo"
                    width={285}
                    height={148}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="hidden dark:block h-9 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#141311] dark:text-[#F4F1EA] cursor-pointer"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                <AppLink
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#E5DFD3] dark:border-[#1A1B21] py-3.5 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  <span>Home</span>
                  <ArrowUpRight className="h-5 w-5 text-[#5C5852] dark:text-[#98959F]" />
                </AppLink>

                <AppLink
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#E5DFD3] dark:border-[#1A1B21] py-3.5 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  <span>About Us</span>
                  <ArrowUpRight className="h-5 w-5 text-[#5C5852] dark:text-[#98959F]" />
                </AppLink>

                {/* Services Expandable Section */}
                <div className="border-b border-[#E5DFD3] dark:border-[#1A1B21]">
                  <div className="flex items-center justify-between py-3.5">
                    <AppLink
                      to="/services"
                      onClick={() => setMobileOpen(false)}
                      className="text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                    >
                      Services
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      aria-label="Toggle service pages"
                      className="grid h-9 w-9 place-items-center rounded-full border border-[#E5DFD3] dark:border-[#24242C] text-[#5C5852] dark:text-[#98959F] cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="mb-3 space-y-1 pl-2">
                      {DETAILED_SERVICES.map((service) => (
                        <AppLink
                          key={service.slug}
                          to={service.path}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#5C5852] dark:text-[#98959F] hover:bg-[#141311]/[0.04] dark:hover:bg-white/[0.04] hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                        >
                          <span>{service.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </AppLink>
                      ))}
                    </div>
                  )}
                </div>

                <AppLink
                  to="/work"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#E5DFD3] dark:border-[#1A1B21] py-3.5 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  <span>Our Work</span>
                  <ArrowUpRight className="h-5 w-5 text-[#5C5852] dark:text-[#98959F]" />
                </AppLink>

                <AppLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#E5DFD3] dark:border-[#1A1B21] py-3.5 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-5 w-5 text-[#5C5852] dark:text-[#98959F]" />
                </AppLink>
              </nav>

              <div className="mt-8">
                <PremiumButton
                  variant="solid-glow"
                  size="hero"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookAudit();
                  }}
                >
                  Get Started
                </PremiumButton>
              </div>

              <div className="mt-auto pt-8 text-sm text-[#5C5852] dark:text-[#98959F]">
                <p>Prefer email?</p>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="mt-1 inline-block text-base font-semibold tracking-[-0.015em] text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  {SITE_EMAIL}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
