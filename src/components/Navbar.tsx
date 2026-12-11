import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  onOpenConnect: () => void;
}

const NAV_LINKS = [
  { label: 'System', href: '#system' },
  { label: 'Technology', href: '#technology' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'About', href: '#about' },
  { label: 'Connect', href: '#connect' },
];

export function Navbar({ onOpenConnect }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSmoothNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#06070A]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="nexus-container h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleSmoothNav(e, '#hero')}
          className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm px-1"
        >
          NEXUS 01
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-9 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleSmoothNav(e, item.href)}
              className="relative py-1 whitespace-nowrap shrink-0 text-slate-300 hover:text-white transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConnect}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 lg:px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#06070A] bg-cyan-400 hover:bg-cyan-300 hover:shadow-[0_0_18px_rgba(34,211,238,0.28)] active:scale-[0.98] transition-all duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070A]"
          >
            Initialize
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-white/[0.04] text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#080A0F]/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 pb-6 pt-3"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/8">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleSmoothNav(e, item.href)}
                  className="min-h-[44px] flex items-center justify-between text-base font-medium text-slate-200 hover:text-cyan-300 transition-colors py-3"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-slate-500">0{NAV_LINKS.indexOf(item) + 1}</span>
                </a>
              ))}
            </nav>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConnect();
                }}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold tracking-wider uppercase text-[#06070A] bg-cyan-400 hover:bg-cyan-300 rounded-md transition-colors cursor-pointer"
              >
                Initialize Connection
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
