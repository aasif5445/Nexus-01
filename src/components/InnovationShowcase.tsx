import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { SHOWCASES } from '../data/nexusData';
import { ResilientImage } from './ResilientImage';

export function InnovationShowcase() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('spine');
  const [showOpticalGrid, setShowOpticalGrid] = useState<boolean>(true);

  const coreShowcase = SHOWCASES[0];
  const chassisShowcase = SHOWCASES[1];
  const symbiosisShowcase = SHOWCASES[2];

  const activeLayer =
    chassisShowcase.layers?.find((l) => l.id === selectedLayerId) ?? chassisShowcase.layers?.[0];

  return (
    <section
      id="showcase"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/8 bg-[#07090E]"
    >
      <div className="nexus-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono tracking-wider text-violet-300 mb-3">
              03. Innovation Showcase
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
              Hardware architectures inside the NEXUS 01 research wing.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-sm leading-relaxed">
            Three flagship prototypes illustrating photonic cognition, axial biomechanics, and co-adaptive human interface synthesis.
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-24 lg:space-y-28">
          {/* Showcase 01: Asymmetric Left Image (7) / Right Editorial (5) */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            <div className="lg:col-span-7 relative rounded-lg overflow-hidden border border-white/10 bg-[#0A0D13] min-h-[260px] sm:min-h-[380px] lg:min-h-[420px]">
              <ResilientImage
                src={coreShowcase.imageSrc}
                alt={coreShowcase.imageAlt}
                fallbackLabel={coreShowcase.chapter}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,7,10,0.08) 40%, rgba(6,7,10,0.72) 100%)',
                }}
              />
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-4 text-xs font-mono text-slate-300">
                <span className="truncate">{coreShowcase.subtitle}</span>
                <span className="text-cyan-300 shrink-0">Bay 04</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-1 sm:py-2">
              <div>
                <div className="text-xs font-mono text-cyan-300 mb-3">{coreShowcase.chapter}</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
                  {coreShowcase.title}
                </h3>
                <p className="mt-4 sm:mt-5 text-base text-slate-300 leading-relaxed max-w-[58ch]">
                  {coreShowcase.description}
                </p>
              </div>

              <dl className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-5">
                {coreShowcase.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-400">{metric.label}</dt>
                    <dd className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.article>

          {/* Showcase 02: Reversed Asymmetric with Interactive Layer Inspection */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between py-1 sm:py-2">
              <div>
                <div className="text-xs font-mono text-violet-300 mb-3">
                  {chassisShowcase.chapter}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
                  {chassisShowcase.title}
                </h3>
                <p className="mt-4 sm:mt-5 text-base text-slate-300 leading-relaxed max-w-[58ch]">
                  {chassisShowcase.description}
                </p>

                {/* Interactive Structural Layer Selector */}
                {chassisShowcase.layers && (
                  <div className="mt-7">
                    <div className="text-xs font-mono text-slate-400 mb-2.5">
                      Inspect Structural Layer
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {chassisShowcase.layers.map((layer) => {
                        const isSelected = layer.id === selectedLayerId;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => setSelectedLayerId(layer.id)}
                            aria-pressed={isSelected}
                            className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                              isSelected
                                ? 'bg-violet-500/20 border-violet-400/60 text-white'
                                : 'bg-[#0C0F16] border-white/10 text-slate-400 hover:text-white hover:border-white/25'
                            }`}
                          >
                            {layer.label}
                          </button>
                        );
                      })}
                    </div>

                    {activeLayer && (
                      <p className="mt-3 text-sm text-slate-300 bg-[#0B0E16] border border-white/10 rounded-md px-4 py-3 leading-relaxed">
                        {activeLayer.note}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <dl className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-5">
                {chassisShowcase.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-slate-400">{metric.label}</dt>
                    <dd className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 relative rounded-lg overflow-hidden border border-white/10 bg-[#0A0D13] min-h-[260px] sm:min-h-[380px] lg:min-h-[440px]">
              <ResilientImage
                src={chassisShowcase.imageSrc}
                alt={chassisShowcase.imageAlt}
                fallbackLabel={chassisShowcase.chapter}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,7,10,0.08) 45%, rgba(6,7,10,0.78) 100%)',
                }}
              />

              {/* Interactive Target Reticle tracking selected layer */}
              {activeLayer && (
                <motion.div
                  key={activeLayer.id}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    left: `${activeLayer.coords.x}%`,
                    top: `${activeLayer.coords.y}%`,
                  }}
                  className="hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none items-center gap-3"
                >
                  <span className="relative flex items-center justify-center w-8 h-8 rounded-full border border-cyan-300/80 bg-cyan-400/10">
                    <span className="w-2 h-2 rounded-full bg-cyan-300" />
                  </span>
                  <span className="font-mono text-[11px] bg-[#06070A]/85 border border-white/15 px-2.5 py-1 rounded text-white whitespace-nowrap">
                    {activeLayer.label}
                  </span>
                </motion.div>
              )}

              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex items-center justify-between gap-4 text-xs font-mono text-slate-300">
                <span className="truncate">{chassisShowcase.subtitle}</span>
                <span className="text-violet-300 shrink-0">± 4.0 µm</span>
              </div>
            </div>
          </motion.article>

          {/* Showcase 03: Full-Width Editorial Cinema Frame */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-lg overflow-hidden border border-white/10 bg-[#0A0D13]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/8] lg:aspect-[16/7] w-full overflow-hidden">
              <ResilientImage
                src={symbiosisShowcase.imageSrc}
                alt={symbiosisShowcase.imageAlt}
                fallbackLabel={symbiosisShowcase.chapter}
                className="w-full h-full object-cover"
              />
              {showOpticalGrid && (
                <div
                  className="absolute inset-0 lab-grid-fine opacity-65 pointer-events-none"
                  aria-hidden="true"
                />
              )}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(6,7,10,0.92) 0%, rgba(6,7,10,0.68) 46%, rgba(6,7,10,0.2) 100%)',
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,7,10,0.15) 0%, rgba(6,7,10,0.88) 100%)',
                }}
              />

              {/* Interactive Optical Grid Toggle */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10">
                <button
                  type="button"
                  onClick={() => setShowOpticalGrid((prev) => !prev)}
                  className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-md bg-[#06070A]/80 backdrop-blur-md border border-white/15 hover:border-cyan-400/50 text-xs font-mono text-slate-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {showOpticalGrid ? <EyeOff className="w-3.5 h-3.5 text-cyan-300" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{showOpticalGrid ? 'Hide Optical Grid' : 'Show Optical Grid'}</span>
                </button>
              </div>
            </div>

            {/* Editorial Caption Bar */}
            <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end border-t border-white/10 bg-[#090C12]">
              <div className="lg:col-span-7">
                <div className="text-xs font-mono text-cyan-300 mb-2">
                  {symbiosisShowcase.chapter}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
                  {symbiosisShowcase.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {symbiosisShowcase.description}
                </p>
              </div>

              <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-8">
                {symbiosisShowcase.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-[11px] font-mono text-slate-400">{metric.label}</dt>
                    <dd className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white mt-1">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
