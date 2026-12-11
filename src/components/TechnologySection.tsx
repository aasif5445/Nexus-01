import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TECHNOLOGIES, TechnologyItem } from '../data/nexusData';
import { ResilientImage } from './ResilientImage';

function CornerTicks() {
  return (
    <div className="pointer-events-none absolute inset-2.5" aria-hidden="true">
      <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/25" />
      <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/25" />
      <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/25" />
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/25" />
    </div>
  );
}

function PhotonicTopologyGraphic({ active }: { active: boolean }) {
  const nodes = [
    { cx: 56, cy: 48 },
    { cx: 56, cy: 100 },
    { cx: 56, cy: 152 },
    { cx: 168, cy: 36 },
    { cx: 168, cy: 78 },
    { cx: 168, cy: 122 },
    { cx: 168, cy: 164 },
    { cx: 280, cy: 62 },
    { cx: 280, cy: 138 },
    { cx: 384, cy: 100 },
  ];

  const edges = [
    [0, 3], [0, 4], [1, 3], [1, 4], [1, 5], [2, 5], [2, 6],
    [3, 7], [4, 7], [4, 8], [5, 7], [5, 8], [6, 8],
    [7, 9], [8, 9],
  ];

  return (
    <div className="relative w-full h-52 sm:h-60 rounded-md border border-white/8 bg-[#07090E] lab-grid-fine overflow-hidden flex items-center justify-center p-4">
      <svg
        viewBox="0 0 440 200"
        className="w-full h-full max-w-md transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        aria-hidden="true"
      >
        {edges.map(([from, to], idx) => {
          const a = nodes[from];
          const b = nodes[to];
          const highlighted = active && idx % 2 === 0;
          return (
            <line
              key={idx}
              x1={a.cx}
              y1={a.cy}
              x2={b.cx}
              y2={b.cy}
              stroke={highlighted ? 'rgba(34, 211, 238, 0.72)' : 'rgba(148, 163, 184, 0.22)'}
              strokeWidth={highlighted ? 1.6 : 1}
              className="transition-colors duration-200"
            />
          );
        })}

        {nodes.map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={idx === 9 ? 9 : 6}
              fill="#06070A"
              stroke={idx === 9 || (active && idx % 3 === 0) ? '#22D3EE' : '#8B5CF6'}
              strokeWidth="1.75"
              className="transition-colors duration-200"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={2.2}
              fill={idx === 9 ? '#22D3EE' : '#E2E8F0'}
            />
          </g>
        ))}

        <text x="36" y="186" className="fill-slate-500 font-mono text-[9px]">
          INPUT LAYER
        </text>
        <text x="140" y="186" className="fill-slate-500 font-mono text-[9px]">
          SPARSE OPTIC
        </text>
        <text x="348" y="186" className="fill-cyan-300/80 font-mono text-[9px]">
          INTENT 0.42ms
        </text>
      </svg>
      <CornerTicks />
    </div>
  );
}

function BioIntegrationGraphic({ active }: { active: boolean }) {
  return (
    <div className="relative w-full h-52 sm:h-60 rounded-md border border-white/8 bg-[#07090E] lab-grid-fine overflow-hidden flex items-center justify-center p-4">
      <svg
        viewBox="0 0 440 200"
        className="w-full h-full max-w-md transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="100"
          r="74"
          fill="none"
          stroke="rgba(139, 92, 246, 0.28)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="220"
          cy="100"
          r="52"
          fill="none"
          stroke={active ? 'rgba(34, 211, 238, 0.7)' : 'rgba(34, 211, 238, 0.35)'}
          strokeWidth="1.5"
          className="transition-colors duration-200"
        />
        <circle
          cx="220"
          cy="100"
          r="24"
          fill={active ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.12)'}
          stroke="#A855F7"
          strokeWidth="1.5"
          className="transition-colors duration-200"
        />

        <line x1="28" y1="100" x2="146" y2="100" stroke="rgba(34, 211, 238, 0.5)" strokeWidth="1.5" />
        <line x1="294" y1="100" x2="412" y2="100" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1.5" />

        <polyline points="68,60 120,60 156,88" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
        <polyline points="68,140 120,140 156,112" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
        <polyline points="372,60 320,60 284,88" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
        <polyline points="372,140 320,140 284,112" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />

        <circle cx="68" cy="60" r="3" fill="#22D3EE" />
        <circle cx="68" cy="140" r="3" fill="#22D3EE" />
        <circle cx="372" cy="60" r="3" fill="#A855F7" />
        <circle cx="372" cy="140" r="3" fill="#A855F7" />
        <circle cx="220" cy="100" r="5" fill="#F8FAFC" />

        <text x="32" y="48" className="fill-slate-400 font-mono text-[9px]">
          NEURAL SIGNAL
        </text>
        <text x="316" y="48" className="fill-violet-300 font-mono text-[9px]">
          TITANIUM ANCHOR
        </text>
        <text x="174" y="190" className="fill-slate-500 font-mono text-[9px]">
          HOMEOSTATIC LOOP · 0.85ms
        </text>
      </svg>
      <CornerTicks />
    </div>
  );
}

function TechnologyCard({
  item,
  spanClass,
  expanded,
  onToggle,
}: {
  item: TechnologyItem;
  spanClass: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const hoverBorderClass =
    item.accent === 'cyan'
      ? 'hover:border-cyan-400/35'
      : 'hover:border-violet-400/35';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${spanClass} group rounded-lg border border-white/10 bg-[#0A0D13] ${hoverBorderClass} transition-colors duration-200 overflow-hidden flex flex-col justify-between p-5 sm:p-7`}
    >
      <div>
        {/* Unified Visual Frame */}
        <div className="mb-6">
          {item.visualType === 'svg-ai' && (
            <PhotonicTopologyGraphic active={hovered || expanded} />
          )}
          {item.visualType === 'svg-integration' && (
            <BioIntegrationGraphic active={hovered || expanded} />
          )}
          {item.visualType === 'image' && item.imageSrc && (
            <div className="relative w-full h-52 sm:h-60 rounded-md overflow-hidden border border-white/8 bg-[#07090E]">
              <ResilientImage
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title}
                fallbackLabel={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,7,10,0.06) 35%, rgba(6,7,10,0.8) 100%)',
                }}
              />
              <CornerTicks />
            </div>
          )}
        </div>

        {/* Unboxed Text Metadata */}
        <div className="flex items-center gap-2.5 text-xs font-mono text-slate-400 mb-2">
          <span className={item.accent === 'cyan' ? 'text-cyan-300' : 'text-violet-300'}>
            {item.index}
          </span>
          <span aria-hidden="true">/</span>
          <span>{item.category}</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
          {item.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[60ch]">
          {item.summary}
        </p>

        {/* Smooth Expandable Technical Brief */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 pt-4 border-t border-white/10"
            >
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                {item.deepSpec}
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {item.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-[#07090E] border border-white/8 rounded px-3 py-2.5"
                  >
                    <dt className="text-[11px] font-mono text-slate-500">{spec.label}</dt>
                    <dd className="text-xs font-mono font-medium text-slate-200 mt-1">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Specification Toggle Footer */}
      <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-slate-400 tabular-nums truncate">
          {item.specs[0].label}: <span className="text-slate-200">{item.specs[0].value}</span>
        </span>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="group/btn inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded text-xs font-medium text-slate-200 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {expanded ? (
            <>
              <Check className="w-3.5 h-3.5 text-cyan-300" />
              <span>Hide Specs</span>
            </>
          ) : (
            <>
              <span>Inspect Specs</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}

export function TechnologySection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // 768px tablet: balanced 2x2 (md:col-span-1); 1024px+ desktop: asymmetric 7/5 + 5/7
  const gridSpans = [
    'md:col-span-1 lg:col-span-7',
    'md:col-span-1 lg:col-span-5',
    'md:col-span-1 lg:col-span-5',
    'md:col-span-1 lg:col-span-7',
  ];

  return (
    <section
      id="technology"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/8 bg-[#06070A]"
    >
      <div className="nexus-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 lg:mb-14"
        >
          <div className="text-xs font-mono tracking-wider text-cyan-300 mb-3">
            02. Core Technology Pillars
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
            Engineered across silicon, photonics, graphene, and titanium.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-xl">
            Each discipline operates as an independent precision domain—and converges seamlessly inside a unified cybernetic architecture.
          </p>
        </motion.div>

        {/* Responsive Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {TECHNOLOGIES.map((item, idx) => (
            <TechnologyCard
              key={item.id}
              item={item}
              spanClass={gridSpans[idx]}
              expanded={expandedId === item.id}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
