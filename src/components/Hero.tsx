import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onOpenConnect: () => void;
}

export function Hero({ onOpenConnect }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxImageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const parallaxGridY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById('system');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-10 overflow-hidden bg-[#06070A]"
    >
      {/* Subtle parallax architectural laboratory grid */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxGridY }}
        className="absolute inset-0 lab-grid-surface opacity-55 pointer-events-none"
        aria-hidden="true"
      />

      {/* Multi-layered atmospheric lighting separating cyborg silhouette from obsidian depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 70% 40%, rgba(34, 211, 238, 0.14) 0%, rgba(139, 92, 246, 0.1) 32%, rgba(6, 7, 10, 0.96) 76%)',
        }}
      />

      {/* Dominant Custom Cyborg Visual with Subtle Parallax Depth */}
      <div className="absolute inset-0 lg:left-[24%] xl:left-[28%] pointer-events-none">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: parallaxImageY }}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
        >
          {/* Secondary depth rim backlight behind specimen */}
          <div
            className="hidden lg:block absolute right-[12%] top-[14%] w-[440px] h-[440px] rounded-full blur-3xl opacity-45"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle, rgba(34,211,238,0.22) 0%, rgba(139,92,246,0.18) 50%, transparent 75%)',
            }}
          />

          <ResilientImage
            src="/src/assets/images/hero_cyborg_humanoid_1796950542889.jpg"
            alt="NEXUS 01 cybernetic humanoid bust with optical neural filaments under controlled cyan and violet light"
            loading="eager"
            fallbackLabel="NEXUS 01 Cybernetic Specimen"
            className="w-full h-full object-cover object-[62%_20%] sm:object-[60%_22%] lg:object-[64%_24%] opacity-65 sm:opacity-80 lg:opacity-95"
          />

          {/* Measured directional contrast scrims for crisp text readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #06070A 0%, rgba(6,7,10,0.92) 30%, rgba(6,7,10,0.48) 58%, rgba(6,7,10,0.18) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,7,10,0.78) 0%, rgba(6,7,10,0.08) 28%, rgba(6,7,10,0.22) 72%, #06070A 100%)',
            }}
          />

          {/* Subtle Animated Holographic Optical Reticle Overlay */}
          <svg
            viewBox="0 0 800 600"
            className="hidden md:block absolute inset-0 w-full h-full opacity-75"
            aria-hidden="true"
          >
            {/* Outer calibrating optical ring aligned near cranial temple */}
            <motion.circle
              cx="490"
              cy="220"
              r="122"
              fill="none"
              stroke="rgba(34, 211, 238, 0.24)"
              strokeWidth="1"
              strokeDasharray="6 10"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '490px 220px' }}
            />
            <motion.circle
              cx="490"
              cy="220"
              r="88"
              fill="none"
              stroke="rgba(139, 92, 246, 0.34)"
              strokeWidth="1"
              strokeDasharray="24 14"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '490px 220px' }}
            />
            {/* Optical calibration crosshairs */}
            <line x1="490" y1="84" x2="490" y2="112" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1" />
            <line x1="490" y1="328" x2="490" y2="356" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1" />
            <line x1="354" y1="220" x2="382" y2="220" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1" />
            <line x1="598" y1="220" x2="626" y2="220" stroke="rgba(34, 211, 238, 0.45)" strokeWidth="1" />

            {/* Subtle horizontal optical sweep line */}
            {!shouldReduceMotion && (
              <motion.line
                x1="395"
                x2="585"
                y1="150"
                y2="150"
                stroke="rgba(34, 211, 238, 0.2)"
                strokeWidth="1"
                animate={{ y1: [145, 295, 145], y2: [145, 295, 145], opacity: [0.1, 0.35, 0.1] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {/* Vector trace to cranial coordinate callout */}
            <polyline
              points="574,164 624,126 710,126"
              fill="none"
              stroke="rgba(34, 211, 238, 0.45)"
              strokeWidth="1"
            />
            <motion.circle
              cx="574"
              cy="164"
              r="3.2"
              fill="#22D3EE"
              animate={shouldReduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <text x="630" y="119" className="fill-cyan-300/80 font-mono text-[9px] tracking-wider">
              OPTICAL LINK 01
            </text>
          </svg>
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 nexus-container my-auto py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-7 xl:col-span-7">
            {/* Unboxed technical coordinate line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tracking-wider text-slate-400 mb-5 sm:mb-6"
            >
              <span className="text-cyan-300">NEXUS 01 Laboratory</span>
              <span aria-hidden="true">·</span>
              <span>Bio-Synthetic Division</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">19.1334° N, 72.9133° E</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight text-white leading-[1.03] max-w-3xl [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.95rem, 4.2vw, 4.1rem)' }}
            >
              THE FUTURE IS NO LONGER HUMAN OR MACHINE.
              <span className="block mt-2.5 sm:mt-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-200 to-violet-400">
                IT&apos;S BOTH.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Where artificial intelligence meets human evolution. Discover the next frontier of
              cybernetic innovation.
            </motion.p>

            {/* Two CTA Buttons with Refined Hover Feedback */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#system"
                onClick={handleExploreClick}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 sm:px-7 py-3 rounded-md bg-cyan-400 hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] active:scale-[0.98] text-[#06070A] font-semibold text-sm tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070A]"
              >
                <span>Explore Systems</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-150 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenConnect}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-5 sm:px-6 py-3 rounded-md border border-white/20 bg-white/[0.04] hover:bg-white/[0.09] hover:border-violet-400/60 active:scale-[0.98] text-white font-medium text-sm tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Initialize Connection</span>
                <ArrowUpRight className="w-4 h-4 text-violet-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right Refined Optical Cortex Telemetry Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-5 flex flex-col items-start lg:items-end justify-end"
          >
            <div className="w-full max-w-md rounded-lg border border-white/12 bg-[#080B12]/80 backdrop-blur-md p-5 sm:p-6 transition-colors duration-200 hover:border-cyan-400/30">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 gap-3">
                <span className="font-mono text-xs tracking-wider text-slate-300">
                  Optical Cortex Telemetry
                </span>
                <span className="font-mono text-[11px] text-cyan-300 whitespace-nowrap">
                  Simulated · Nominal
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Synaptic Latency</div>
                  <div className="font-mono tabular-nums text-xl font-semibold text-white">
                    0.42 <span className="text-xs font-normal text-slate-400">ms</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Link Bandwidth</div>
                  <div className="font-mono tabular-nums text-xl font-semibold text-white">
                    14.8 <span className="text-xs font-normal text-slate-400">Gbps</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Cortical Array</div>
                  <div className="font-mono tabular-nums text-xl font-semibold text-white">
                    16,384 <span className="text-xs font-normal text-slate-400">ch</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Thermal Delta</div>
                  <div className="font-mono tabular-nums text-xl font-semibold text-violet-300">
                    +0.11 <span className="text-xs font-normal text-slate-400">°C</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator & Bottom Technical Coordinates */}
      <div className="relative z-10 nexus-container pt-4 flex items-center justify-between gap-4 border-t border-white/8">
        <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
          <span>Series 01 Architecture</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span className="hidden sm:inline">Closed-Loop Bio-Synthetic Convergence</span>
        </div>

        <a
          href="#system"
          onClick={handleExploreClick}
          className="group inline-flex items-center gap-3 text-xs font-mono tracking-wider text-slate-400 hover:text-cyan-300 transition-colors py-1 whitespace-nowrap shrink-0"
        >
          <span>Scroll to inspect</span>
          <span className="relative w-5 h-8 rounded-full border border-white/25 group-hover:border-cyan-400/60 flex justify-center pt-1.5 transition-colors">
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], opacity: [0.9, 0.25, 0.9] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="w-0.5 h-2 rounded-full bg-cyan-400"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
