import { useMemo, useState } from 'react';
import { Activity, Cpu, Layers, Sliders } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CalibrationMode, SUBSYSTEMS, SubsystemTelemetry } from '../data/nexusData';

const MODE_LABELS: { id: CalibrationMode; label: string }[] = [
  { id: 'nominal', label: 'Nominal' },
  { id: 'high-gain', label: 'High-Gain' },
  { id: 'diagnostic', label: 'Diagnostic' },
];

const SUBSYSTEM_ICONS: Record<SubsystemTelemetry['id'], typeof Cpu> = {
  ai: Cpu,
  neural: Activity,
  cybernetic: Layers,
  hmi: Sliders,
};

export function SystemInterface() {
  const [activeId, setActiveId] = useState<SubsystemTelemetry['id']>('ai');
  const [mode, setMode] = useState<CalibrationMode>('nominal');
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const active = useMemo(
    () => SUBSYSTEMS.find((s) => s.id === activeId) ?? SUBSYSTEMS[0],
    [activeId]
  );

  // Build responsive waveform coordinates distinctly shaped per calibration mode
  const waveData = useMemo(() => {
    return active.waveformBase.map((val, idx) => {
      if (mode === 'high-gain') {
        const amplified = val * 1.14 + Math.sin(idx * 1.3 + active.waveformPhaseShift) * 8;
        return Math.min(95, Math.max(16, Math.round(amplified)));
      }
      if (mode === 'diagnostic') {
        // Smooth deterministic diagnostic sweep wave
        const sweep = 48 + Math.sin(idx * 0.45 + active.waveformPhaseShift) * 24;
        return Math.min(86, Math.max(18, Math.round(sweep)));
      }
      const baseline = val + Math.sin(idx + active.waveformPhaseShift) * 4;
      return Math.min(92, Math.max(14, Math.round(baseline)));
    });
  }, [active, mode]);

  const secondaryWave = useMemo(() => {
    return waveData.map((v, idx) =>
      Math.max(14, Math.min(90, Math.round(v * 0.72 + Math.cos(idx * 0.8) * 9)))
    );
  }, [waveData]);

  const buildPolyline = (points: number[]) => {
    const stepX = 600 / (points.length - 1);
    return points
      .map((yVal, i) => {
        const x = i * stepX;
        const y = 185 - (yVal / 100) * 160;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const primaryPoints = buildPolyline(waveData);
  const secondaryPoints = buildPolyline(secondaryWave);
  const areaPoints = `0,190 ${primaryPoints} 600,190`;

  // Polygonal Radar Calibration Points & Vertex Dots (240x240 viewBox)
  const radarVertices = useMemo(() => {
    const cx = 120;
    const cy = 120;
    const r = 82;
    return active.radarAxes.map((axis, idx) => {
      const angle = (Math.PI * 2 * idx) / active.radarAxes.length - Math.PI / 2;
      const ratio = axis.values[mode] / 100;
      return {
        x: cx + Math.cos(angle) * r * ratio,
        y: cy + Math.sin(angle) * r * ratio,
      };
    });
  }, [active, mode]);

  const radarPolygon = useMemo(
    () => radarVertices.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' '),
    [radarVertices]
  );

  // Mode-responsive accent colors
  const accentStroke =
    mode === 'diagnostic'
      ? '#F59E0B'
      : active.accent === 'cyan'
      ? '#22D3EE'
      : '#A855F7';

  const accentFill =
    mode === 'diagnostic'
      ? 'rgba(245, 158, 11, 0.14)'
      : active.accent === 'cyan'
      ? 'rgba(34, 211, 238, 0.14)'
      : 'rgba(168, 85, 247, 0.16)';

  const statusTextColor =
    mode === 'diagnostic'
      ? 'text-amber-300'
      : active.accent === 'cyan'
      ? 'text-cyan-300'
      : 'text-violet-300';

  const hoveredSample = hoverIndex !== null ? waveData[hoverIndex] : null;
  const hoveredTimeMs = hoverIndex !== null ? (hoverIndex * 0.25).toFixed(2) : null;

  return (
    <section
      id="system"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/8 bg-[#06070A]"
    >
      <div className="nexus-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10 mb-12 lg:mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono tracking-wider text-cyan-300 mb-3">
              01. System Telemetry Interface
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
              Four synchronized layers beneath a single nervous system.
            </h2>
          </div>

          {/* Calibration Mode Segmented Control */}
          <div className="flex flex-col lg:items-end gap-2">
            <span className="text-xs font-mono text-slate-400">
              Calibration Profile <span className="text-slate-500">· Simulated</span>
            </span>
            <div
              role="group"
              aria-label="Calibration Profile"
              className="inline-flex items-center p-1 rounded-lg bg-[#0D1017] border border-white/10 w-fit"
            >
              {MODE_LABELS.map((item) => {
                const isSelected = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setMode(item.id)}
                    className={`min-h-[38px] px-3 sm:px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? item.id === 'diagnostic'
                          ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40'
                          : 'bg-cyan-400/15 text-white border border-cyan-400/40'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Asymmetric Split Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Interactive Subsystem Selector (4 interactive panels) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {SUBSYSTEMS.map((subsystem) => {
              const Icon = SUBSYSTEM_ICONS[subsystem.id];
              const isSelected = subsystem.id === active.id;
              const isCyan = subsystem.accent === 'cyan';

              return (
                <button
                  key={subsystem.id}
                  type="button"
                  onClick={() => setActiveId(subsystem.id)}
                  aria-pressed={isSelected}
                  className={`group text-left w-full rounded-lg p-5 border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? isCyan
                        ? 'bg-[#0D131D] border-cyan-400/55'
                        : 'bg-[#110E1D] border-violet-400/55'
                      : 'bg-[#0A0D13] border-white/10 hover:border-white/25 hover:bg-[#0D1017]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isSelected
                            ? isCyan
                              ? 'text-cyan-300'
                              : 'text-violet-300'
                            : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      <span className="font-display text-base sm:text-[17px] font-semibold text-white truncate">
                        {subsystem.index}. {subsystem.name}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] shrink-0 ${
                        isSelected
                          ? isCyan
                            ? 'text-cyan-300'
                            : 'text-violet-300'
                          : 'text-slate-500'
                      }`}
                    >
                      {subsystem.shortLabel}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed line-clamp-2">
                    {subsystem.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Main Telemetry Viewport & Calibration Stage */}
          <div className="lg:col-span-8 rounded-lg border border-white/10 bg-[#0A0D13] flex flex-col justify-between overflow-hidden">
            {/* Top Telemetry Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/10 bg-[#0D1017]">
              <div>
                <div className="text-xs font-mono text-slate-400">{active.architecture}</div>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  {active.name}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
                <span className="text-slate-400">
                  Profile:{' '}
                  <span className="text-slate-100 capitalize">{mode.replace('-', ' ')}</span>
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className={`inline-flex items-center gap-1.5 ${statusTextColor}`}>
                  <motion.span
                    animate={
                      shouldReduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }
                    }
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >
                    ●
                  </motion.span>
                  <span>{active.modeStatus[mode]}</span>
                </span>
              </div>
            </div>

            {/* Dual Visualization Stage: Waveform + Radar Calibration */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 p-5 sm:p-6 items-center">
              {/* Waveform Oscilloscope with Interactive Crosshair */}
              <div className="xl:col-span-8 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 mb-3">
                  <span>Signal Resonance · Primary vs Reference</span>
                  <span className="tabular-nums text-slate-300">
                    {hoveredSample !== null
                      ? `t = ${hoveredTimeMs} ms · Amp = ${hoveredSample}%`
                      : 'Hover trace to inspect coordinates'}
                  </span>
                </div>

                <div
                  className="relative rounded-md border border-white/8 bg-[#07090E] p-3 lab-grid-fine cursor-crosshair overflow-hidden"
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <svg
                    viewBox="0 0 600 200"
                    className="w-full h-44 sm:h-52 overflow-visible"
                    aria-label={`${active.name} simulated telemetry waveform in ${mode} mode`}
                  >
                    {/* Reference horizontal baselines */}
                    <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
                    <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 5" />
                    <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />

                    {/* Area fill under primary curve */}
                    <motion.polygon
                      animate={{ points: areaPoints }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      fill={accentFill}
                    />

                    {/* Secondary dashed reference curve */}
                    <motion.polyline
                      animate={{ points: secondaryPoints }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.45)"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                    />

                    {/* Primary active telemetry curve */}
                    <motion.polyline
                      animate={{ points: primaryPoints, stroke: accentStroke }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      fill="none"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />

                    {/* Interactive hover crosshair & snap node */}
                    {hoverIndex !== null && (
                      <>
                        <line
                          x1={(hoverIndex * 600) / (waveData.length - 1)}
                          y1="8"
                          x2={(hoverIndex * 600) / (waveData.length - 1)}
                          y2="192"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="1"
                        />
                        <circle
                          cx={(hoverIndex * 600) / (waveData.length - 1)}
                          cy={185 - (waveData[hoverIndex] / 100) * 160}
                          r="4.5"
                          fill="#06070A"
                          stroke={accentStroke}
                          strokeWidth="2"
                        />
                      </>
                    )}

                    {/* Invisible hit slices for precise hover inspection */}
                    {waveData.map((_, idx) => {
                      const sliceW = 600 / waveData.length;
                      return (
                        <rect
                          key={idx}
                          x={idx * sliceW}
                          y={0}
                          width={sliceW}
                          height={200}
                          fill="transparent"
                          onMouseEnter={() => setHoverIndex(idx)}
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Radar Parameter Calibration */}
              <div className="xl:col-span-4 flex flex-col items-center">
                <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>Axis Calibration</span>
                  <span className="tabular-nums text-slate-300">6-DOF</span>
                </div>
                <svg
                  viewBox="0 0 240 240"
                  className="w-44 h-44 sm:w-52 sm:h-52"
                  aria-label={`${active.name} parameter radar calibration`}
                >
                  {[0.35, 0.68, 1].map((scale, sIdx) => {
                    const ringPts = active.radarAxes
                      .map((_, idx) => {
                        const angle = (Math.PI * 2 * idx) / active.radarAxes.length - Math.PI / 2;
                        const x = 120 + Math.cos(angle) * 82 * scale;
                        const y = 120 + Math.sin(angle) * 82 * scale;
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(' ');
                    return (
                      <polygon
                        key={sIdx}
                        points={ringPts}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {active.radarAxes.map((axis, idx) => {
                    const angle = (Math.PI * 2 * idx) / active.radarAxes.length - Math.PI / 2;
                    const xEnd = 120 + Math.cos(angle) * 82;
                    const yEnd = 120 + Math.sin(angle) * 82;
                    const xLbl = 120 + Math.cos(angle) * 102;
                    const yLbl = 120 + Math.sin(angle) * 102;
                    return (
                      <g key={axis.label}>
                        <line
                          x1="120"
                          y1="120"
                          x2={xEnd}
                          y2={yEnd}
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="1"
                        />
                        <text
                          x={xLbl}
                          y={yLbl + 3}
                          textAnchor="middle"
                          className="fill-slate-400 font-mono text-[9px] uppercase"
                        >
                          {axis.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Smoothly Animated Calibration Polygon */}
                  <motion.polygon
                    animate={{ points: radarPolygon, fill: accentFill, stroke: accentStroke }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    strokeWidth="2"
                  />

                  {/* Animated Vertex Nodes */}
                  {radarVertices.map((pt, idx) => (
                    <motion.circle
                      key={idx}
                      animate={{ cx: pt.x, cy: pt.y, fill: accentStroke }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      r="2.8"
                    />
                  ))}
                </svg>
              </div>
            </div>

            {/* Bottom 4-Column Tabular Readouts (uniform 1px grid lines across all viewports) */}
            <div className="border-t border-white/10">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10">
                {active.metrics.map((m) => (
                  <div key={m.label} className="bg-[#0B0E15] p-4 sm:p-5">
                    <div className="text-xs text-slate-400 mb-1.5">{m.label}</div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${active.id}-${mode}-${m.label}`}
                        initial={{ opacity: 0.35, y: 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0.35, y: -3 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-white">
                          {m.value[mode]}
                          <span className="text-xs font-normal text-slate-400 ml-1.5">
                            {m.unit}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 mt-1">
                          {m.delta[mode]}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Explicit Simulated Demonstration Data Notice */}
              <div className="px-5 sm:px-6 py-2.5 bg-[#080A0F] border-t border-white/8 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                <span>Simulated demonstration telemetry · Illustrative calibration model</span>
                <span className="tabular-nums">Sampling frame: 250 Hz reference</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
