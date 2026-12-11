import { motion } from 'motion/react';
import { ABOUT_PILLARS } from '../data/nexusData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/8 bg-[#06070A]"
    >
      <div className="nexus-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Manifesto Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="text-xs font-mono tracking-wider text-cyan-300 mb-3">
              04. Philosophy &amp; Mandate
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              Technology should extend biology without erasing what makes us human.
            </h2>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-400">
              <span>Zurich · Mumbai Research Exchange</span>
              <span aria-hidden="true">·</span>
              <span>IIT Bombay Techfest Showcase</span>
            </div>
          </motion.div>

          {/* Right Philosophy Prose & Three Hairline-Separated Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-base text-slate-300 leading-relaxed mb-12">
              <p>
                Founded at the intersection of computational neuroscience, photonics, and precision
                biomechanics, NEXUS 01 exists to dissolve the boundary between biological intent
                and engineered capability.
              </p>
              <p>
                Every implant, exoskeleton, and cognitive kernel we design undergoes continuous
                closed-loop validation—ensuring human agency remains sovereign across every
                millisecond of machine assistance.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-cyan-300">{pillar.index}.</span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] text-slate-400 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
