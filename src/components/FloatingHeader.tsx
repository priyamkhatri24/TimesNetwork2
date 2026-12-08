import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LOGO_ASSETS } from '../data/healthverseData';

const NAV_LINKS = [
  { href: '#chapters', label: 'Chapters' },
  { href: '#impact', label: 'Impact' },
  { href: '#voices', label: 'Voices' },
  { href: '#awards', label: 'Awards' },
] as const;

export function FloatingHeader() {
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateSurfaceState = () => {
      const scrollY = window.scrollY;
      setHasScrolled(scrollY > 36);

      const darkSections = document.querySelectorAll<HTMLElement>('[data-surface="dark"]');
      const probeY = 44;
      let overDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });
      setIsDarkZone(overDark);
    };

    updateSurfaceState();
    window.addEventListener('scroll', updateSurfaceState, { passive: true });
    window.addEventListener('resize', updateSurfaceState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateSurfaceState);
      window.removeEventListener('resize', updateSurfaceState);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isDarkZone
          ? 'border-b border-white/10 bg-[#0D1326]/88 text-white'
          : hasScrolled
            ? 'border-b border-[#223F99]/10 bg-[#F8F9FC]/92 text-[#0D1326]'
            : 'border-b border-transparent bg-transparent text-[#0D1326]'
      } backdrop-blur-md`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-8 px-6 sm:h-20 lg:px-10">
        {/* Zone 1: Larger Contextual Healthverse Brand Logo */}
        <a
          href="#top"
          aria-label="Times Network Healthverse — Home"
          className="relative flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C]"
        >
          <img
            src={isDarkZone ? LOGO_ASSETS.white : LOGO_ASSETS.color}
            alt="Times Network Healthverse Summit & Awards"
            referrerPolicy="no-referrer"
            className="h-14 w-auto object-contain object-left transition-opacity duration-200 sm:h-16"
          />
        </a>

        {/* Zone 2: Concise Single-Line Anchor Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C] ${
                isDarkZone
                  ? 'text-white/80 hover:text-white'
                  : 'text-[#0D1326]/75 hover:text-[#223F99]'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#EB661C] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Times Network Logo + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#impact"
            aria-label="Times Network — Broadcast Partner"
            className="flex shrink-0 items-center px-1 py-1 transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C]"
          >
            <img
              src={isDarkZone ? LOGO_ASSETS.timesNetworkWhite : LOGO_ASSETS.timesNetwork}
              alt="Times Network"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain transition-opacity duration-200 sm:h-11"
            />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`flex h-10 w-10 items-center justify-center rounded-sm transition-colors md:hidden ${
              isDarkZone
                ? 'text-white hover:bg-white/10'
                : 'text-[#0D1326] hover:bg-[#223F99]/8'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`border-t px-6 py-4 md:hidden ${
              isDarkZone
                ? 'border-white/10 bg-[#0D1326] text-white'
                : 'border-[#223F99]/10 bg-[#F8F9FC] text-[#0D1326]'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-current/10 py-2 text-base font-medium last:border-b-0"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#EB661C]" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
