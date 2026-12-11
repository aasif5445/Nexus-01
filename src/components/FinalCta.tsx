import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface FinalCtaProps {
  onOpenConnect: () => void;
}

export function FinalCta({ onOpenConnect }: FinalCtaProps) {
  const ctaRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const parallaxGlowY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      ref={ctaRef}
      id="connect"
      className="relative py-24 sm:py-32 lg:py-36 border-t border-white/8 bg-[#06070A] overflow-hidden"
    >
      {/* Subtle parallax focal illumination */}
      <motion.div
        style={
          shouldReduceMotion
            ? {
                background:
                  'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(34, 211, 238, 0.08) 0%, rgba(139, 92, 246, 0.06) 45%, rgba(6, 7, 10, 0) 80%)',
              }
            : {
                y: parallaxGlowY,
                background:
                  'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(34, 211, 238, 0.08) 0%, rgba(139, 92, 246, 0.06) 45%, rgba(6, 7, 10, 0) 80%)',
              }
        }
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 lab-grid-surface opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 nexus-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-xs font-mono tracking-wider text-cyan-300 mb-4">
            05. Direct Research Interface
          </div>

          <h2
            className="font-display font-bold tracking-tight text-white leading-[1.04] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.05rem, 4.5vw, 3.85rem)' }}
          >
            READY TO ENTER THE NEXT ERA?
          </h2>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
            Request laboratory briefings, architectural documentation, or academic research exchange
            access with the NEXUS 01 engineering team.
          </p>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onOpenConnect}
              className="group inline-flex items-center justify-center gap-3 min-h-[52px] px-7 sm:px-8 py-3.5 rounded-md bg-cyan-400 hover:bg-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] active:scale-[0.98] text-[#06070A] font-display font-bold text-sm sm:text-base tracking-wider uppercase transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070A]"
            >
              <span>INITIALIZE CONNECTION</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
