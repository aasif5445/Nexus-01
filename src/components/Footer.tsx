import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenConnect: () => void;
}

const FOOTER_LINKS = [
  { label: 'System Interface', href: '#system' },
  { label: 'Technology', href: '#technology' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Philosophy', href: '#about' },
];

const SOCIAL_LINKS = [
  { label: 'X / Twitter', href: '#connect' },
  { label: 'GitHub', href: '#connect' },
  { label: 'LinkedIn', href: '#connect' },
  { label: 'Research Portal', href: '#connect' },
];

export function Footer({ onOpenConnect }: FooterProps) {
  const handleSmoothNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#050608] text-slate-400">
      <div className="nexus-container py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              onClick={(e) => handleSmoothNav(e, '#hero')}
              className="font-display text-xl font-bold tracking-[0.14em] text-white inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              NEXUS 01
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Cybernetic research laboratory advancing neural integration, photonic AI, and
              human-machine robotics.
            </p>
            <div className="mt-5 text-xs font-mono text-slate-500">
              IIT Bombay Techfest Campus Ambassador Edition · 2026
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <div className="text-xs font-mono text-slate-300 mb-4">Navigation</div>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothNav(e, link.href)}
                    className="hover:text-cyan-300 transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels & Social Placeholders */}
          <div className="md:col-span-4">
            <div className="text-xs font-mono text-slate-300 mb-4">Channels</div>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <button
                  key={social.label}
                  type="button"
                  onClick={onOpenConnect}
                  className="group inline-flex items-center gap-1.5 text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 NEXUS 01 Cybernetic Research Laboratory. All rights reserved.</p>
          <p className="font-mono">Architecture Series 01 · Obsidian Edition</p>
        </div>
      </div>
    </footer>
  );
}
