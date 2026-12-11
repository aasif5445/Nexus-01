export type CalibrationMode = 'nominal' | 'high-gain' | 'diagnostic';

export interface SubsystemTelemetry {
  id: 'ai' | 'neural' | 'cybernetic' | 'hmi';
  index: string;
  name: string;
  shortLabel: string;
  architecture: string;
  summary: string;
  statusLabel: string;
  modeStatus: Record<CalibrationMode, string>;
  metrics: {
    label: string;
    value: Record<CalibrationMode, string>;
    unit: string;
    delta: Record<CalibrationMode, string>;
  }[];
  radarAxes: {
    label: string;
    values: Record<CalibrationMode, number>; // 0 to 100
  }[];
  waveformBase: number[];
  waveformPhaseShift: number;
  accent: 'cyan' | 'violet';
}

export const SUBSYSTEMS: SubsystemTelemetry[] = [
  {
    id: 'ai',
    index: '01',
    name: 'Artificial Intelligence',
    shortLabel: 'Cognitive Kernel',
    architecture: 'Photonic Sparse Transformer · Multi-Modal Inference',
    summary:
      'Deterministic reasoning fabrics trained on biological motor priors and real-time environmental kinematics, sustaining sub-millisecond predictive foresight.',
    statusLabel: 'Phase Locked',
    modeStatus: {
      nominal: 'Phase Locked · Baseline',
      'high-gain': 'Overdrive · Peak Inference',
      diagnostic: 'Audit Sweep · Safe Bounds',
    },
    accent: 'cyan',
    metrics: [
      {
        label: 'Inference Latency',
        value: { nominal: '0.42', 'high-gain': '0.19', diagnostic: '0.68' },
        unit: 'ms',
        delta: {
          nominal: '-0.04 ms vs baseline',
          'high-gain': '-0.23 ms turbo lock',
          diagnostic: 'Deterministic check',
        },
      },
      {
        label: 'Synaptic Coherence',
        value: { nominal: '99.42', 'high-gain': '99.87', diagnostic: '98.90' },
        unit: '%',
        delta: {
          nominal: '+0.14 % / cycle',
          'high-gain': 'Peak phase alignment',
          diagnostic: 'Noise floor verified',
        },
      },
      {
        label: 'Tensor Throughput',
        value: { nominal: '420.8', 'high-gain': '684.2', diagnostic: '215.0' },
        unit: 'TOPS',
        delta: {
          nominal: 'Thermal envelope nominal',
          'high-gain': '+62.5 % optical boost',
          diagnostic: 'Half-rate verification',
        },
      },
      {
        label: 'Core Dissipation',
        value: { nominal: '14.2', 'high-gain': '22.8', diagnostic: '9.4' },
        unit: 'W',
        delta: {
          nominal: 'Cryo-passive equilibrium',
          'high-gain': 'Active cooling engaged',
          diagnostic: 'Low-draw standby',
        },
      },
    ],
    radarAxes: [
      { label: 'Prediction', values: { nominal: 88, 'high-gain': 96, diagnostic: 78 } },
      { label: 'Stability', values: { nominal: 94, 'high-gain': 84, diagnostic: 98 } },
      { label: 'Plasticity', values: { nominal: 82, 'high-gain': 93, diagnostic: 74 } },
      { label: 'Throughput', values: { nominal: 86, 'high-gain': 97, diagnostic: 65 } },
      { label: 'Efficiency', values: { nominal: 91, 'high-gain': 76, diagnostic: 95 } },
      { label: 'Alignment', values: { nominal: 95, 'high-gain': 90, diagnostic: 99 } },
    ],
    waveformBase: [38, 45, 58, 72, 68, 84, 79, 64, 52, 60, 77, 89, 82, 66, 54, 48, 63, 76, 85, 71],
    waveformPhaseShift: 0,
  },
  {
    id: 'neural',
    index: '02',
    name: 'Neural Integration',
    shortLabel: 'Cortical Bridge',
    architecture: 'Bidirectional Optogenetic & Graphene Micro-Lace',
    summary:
      'Ultra-flexible biopolymer electrode arrays that resolve single-spike cortical intent without glial scarring, translating thought into lossless telemetry.',
    statusLabel: 'Signal Calibrated',
    modeStatus: {
      nominal: 'Signal Calibrated',
      'high-gain': 'High-Density Sampling',
      diagnostic: 'Impedance Scan Active',
    },
    accent: 'violet',
    metrics: [
      {
        label: 'Active Channels',
        value: { nominal: '16,384', 'high-gain': '32,768', diagnostic: '8,192' },
        unit: 'ch',
        delta: {
          nominal: 'Zero packet dropout',
          'high-gain': 'Dual-hemisphere array',
          diagnostic: 'Isolated sector probe',
        },
      },
      {
        label: 'Spike Resolution',
        value: { nominal: '0.018', 'high-gain': '0.009', diagnostic: '0.025' },
        unit: 'mV',
        delta: {
          nominal: 'SNR 42.6 dB',
          'high-gain': 'SNR 48.1 dB ultra-fine',
          diagnostic: 'Baseline floor check',
        },
      },
      {
        label: 'Link Bandwidth',
        value: { nominal: '14.80', 'high-gain': '26.40', diagnostic: '7.20' },
        unit: 'Gbps',
        delta: {
          nominal: 'Full duplex optical',
          'high-gain': 'Burst wave multiplexed',
          diagnostic: 'Parity verification',
        },
      },
      {
        label: 'Tissue Thermal Delta',
        value: { nominal: '+0.11', 'high-gain': '+0.24', diagnostic: '+0.05' },
        unit: '°C',
        delta: {
          nominal: 'Below 0.5 °C threshold',
          'high-gain': 'Guard limit nominal',
          diagnostic: 'Minimal thermal load',
        },
      },
    ],
    radarAxes: [
      { label: 'Sensitivity', values: { nominal: 90, 'high-gain': 97, diagnostic: 82 } },
      { label: 'Biocompat', values: { nominal: 97, 'high-gain': 91, diagnostic: 99 } },
      { label: 'Bandwidth', values: { nominal: 84, 'high-gain': 96, diagnostic: 68 } },
      { label: 'Latency', values: { nominal: 92, 'high-gain': 98, diagnostic: 84 } },
      { label: 'Isolation', values: { nominal: 89, 'high-gain': 83, diagnostic: 96 } },
      { label: 'Fidelity', values: { nominal: 93, 'high-gain': 95, diagnostic: 90 } },
    ],
    waveformBase: [42, 66, 81, 59, 44, 71, 90, 74, 51, 39, 64, 86, 79, 55, 46, 68, 88, 72, 57, 49],
    waveformPhaseShift: 2,
  },
  {
    id: 'cybernetic',
    index: '03',
    name: 'Cybernetic Systems',
    shortLabel: 'Somatic Chassis',
    architecture: 'Carbon-Titanium Endoskeleton · Electro-Fluidic Tendons',
    summary:
      'High-torque synthetic musculature coupled with machined Grade-5 titanium articulation, engineered for silent micro-newton dexterity and heavy load symmetry.',
    statusLabel: 'Torque Balanced',
    modeStatus: {
      nominal: 'Torque Balanced',
      'high-gain': 'Peak Load Actuation',
      diagnostic: 'Joint Tension Audit',
    },
    accent: 'cyan',
    metrics: [
      {
        label: 'Actuator Response',
        value: { nominal: '1.12', 'high-gain': '0.74', diagnostic: '1.85' },
        unit: 'ms',
        delta: {
          nominal: 'Closed-loop damper',
          'high-gain': 'Rapid reflex gain',
          diagnostic: 'Step-response calibration',
        },
      },
      {
        label: 'Peak Grip Force',
        value: { nominal: '480', 'high-gain': '720', diagnostic: '240' },
        unit: 'N',
        delta: {
          nominal: '0.02 N micro-step',
          'high-gain': 'Titanium lock engaged',
          diagnostic: 'Compliance test load',
        },
      },
      {
        label: 'Structural Rigidity',
        value: { nominal: '99.18', 'high-gain': '99.64', diagnostic: '99.92' },
        unit: '%',
        delta: {
          nominal: 'Zero harmonic drift',
          'high-gain': 'Active shear stiffening',
          diagnostic: 'Static alignment lock',
        },
      },
      {
        label: 'Cell Reserve',
        value: { nominal: '94.6', 'high-gain': '88.2', diagnostic: '97.4' },
        unit: '%',
        delta: {
          nominal: '38.4 h active autonomy',
          'high-gain': '24.1 h high-output',
          diagnostic: '52.0 h low-drain audit',
        },
      },
    ],
    radarAxes: [
      { label: 'Torque', values: { nominal: 86, 'high-gain': 98, diagnostic: 64 } },
      { label: 'Precision', values: { nominal: 94, 'high-gain': 89, diagnostic: 97 } },
      { label: 'Endurance', values: { nominal: 91, 'high-gain': 78, diagnostic: 95 } },
      { label: 'Damping', values: { nominal: 88, 'high-gain': 85, diagnostic: 94 } },
      { label: 'Density', values: { nominal: 92, 'high-gain': 94, diagnostic: 88 } },
      { label: 'Thermal', values: { nominal: 87, 'high-gain': 75, diagnostic: 96 } },
    ],
    waveformBase: [50, 56, 62, 70, 78, 82, 75, 67, 59, 53, 58, 69, 80, 86, 79, 68, 61, 55, 62, 71],
    waveformPhaseShift: 4,
  },
  {
    id: 'hmi',
    index: '04',
    name: 'Human-Machine Interface',
    shortLabel: 'Sensory Loop',
    architecture: 'Tactile-Proprioceptive Co-Adaptive Feedback Matrix',
    summary:
      'Bidirectional haptic encoding turns titanium touch into genuine human sensation—allowing pressure, texture, and thermal gradients to feel native.',
    statusLabel: 'Loop Synchronized',
    modeStatus: {
      nominal: 'Loop Synchronized',
      'high-gain': 'Hyper-Tactile Gain',
      diagnostic: 'Sensory Drift Check',
    },
    accent: 'violet',
    metrics: [
      {
        label: 'Sensory Return',
        value: { nominal: '0.85', 'high-gain': '0.48', diagnostic: '1.20' },
        unit: 'ms',
        delta: {
          nominal: 'Below perceptual threshold',
          'high-gain': 'Sub-0.5 ms reflex path',
          diagnostic: 'Latency parity sweep',
        },
      },
      {
        label: 'Tactile Density',
        value: { nominal: '2,400', 'high-gain': '4,800', diagnostic: '1,200' },
        unit: 'pts/cm²',
        delta: {
          nominal: 'Sub-millimeter ridge map',
          'high-gain': '2x micro-texture array',
          diagnostic: 'Quadrant sensor check',
        },
      },
      {
        label: 'Co-Adaptation',
        value: { nominal: '98.75', 'high-gain': '99.40', diagnostic: '97.80' },
        unit: '%',
        delta: {
          nominal: 'Continuously recalibrating',
          'high-gain': 'Zero tremor latency',
          diagnostic: 'Baseline convergence',
        },
      },
      {
        label: 'Error Margin',
        value: { nominal: '0.004', 'high-gain': '0.002', diagnostic: '0.001' },
        unit: 'rad',
        delta: {
          nominal: 'Optical encoder lock',
          'high-gain': 'Fine-grain tracking',
          diagnostic: 'Reference zeroed',
        },
      },
    ],
    radarAxes: [
      { label: 'Haptics', values: { nominal: 92, 'high-gain': 98, diagnostic: 84 } },
      { label: 'Symmetry', values: { nominal: 90, 'high-gain': 88, diagnostic: 96 } },
      { label: 'Clarity', values: { nominal: 94, 'high-gain': 96, diagnostic: 91 } },
      { label: 'Reflex', values: { nominal: 87, 'high-gain': 95, diagnostic: 76 } },
      { label: 'Comfort', values: { nominal: 95, 'high-gain': 85, diagnostic: 98 } },
      { label: 'Recall', values: { nominal: 89, 'high-gain': 92, diagnostic: 93 } },
    ],
    waveformBase: [34, 49, 64, 79, 88, 76, 61, 47, 41, 56, 73, 85, 91, 78, 63, 49, 44, 59, 75, 68],
    waveformPhaseShift: 6,
  },
];

export interface TechnologyItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  deepSpec: string;
  specs: { label: string; value: string }[];
  visualType: 'svg-ai' | 'image' | 'svg-integration';
  imageSrc?: string;
  imageAlt?: string;
  accent: 'cyan' | 'violet';
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: 'tech-ai',
    index: '01',
    title: 'Artificial Intelligence',
    category: 'Predictive Cognitive Architecture',
    summary:
      'Optical tensor processors modeled after biological cortical columns—capable of anticipating human motor intent 40 milliseconds before conscious muscle activation.',
    deepSpec:
      'Built on sparse event-driven neural weights that execute continuously in sub-15W thermal envelopes without cloud roundtrips.',
    specs: [
      { label: 'Weight Topology', value: '128B Sparse Photonic' },
      { label: 'Decision Horizon', value: '0.42 ms On-Device' },
      { label: 'Safety Kernel', value: 'Hardware-Bounded Guard' },
    ],
    visualType: 'svg-ai',
    accent: 'cyan',
  },
  {
    id: 'tech-neural',
    index: '02',
    title: 'Neural Interfaces',
    category: 'Graphene & Optogenetic Lace',
    summary:
      'Micron-thin flexible polymer membranes carrying 16,384 optical and electrical micro-channels, reading cortical spikes in real time with minimal cellular disruption.',
    deepSpec:
      'Self-passivating gold-graphene traces conform to sulcal curvature, sustaining high signal-to-noise fidelity across multi-year deployments.',
    specs: [
      { label: 'Mesh Thickness', value: '4.2 µm Biopolymer' },
      { label: 'Channel Density', value: '16,384 Bidirectional' },
      { label: 'Signal Isolation', value: '42.6 dB Optical' },
    ],
    visualType: 'image',
    imageSrc: '/src/assets/images/tech_neural_interface_1796950543090.jpg',
    imageAlt: 'Macro photograph of a flexible bio-electronic neural lace mesh on obsidian laboratory glass',
    accent: 'cyan',
  },
  {
    id: 'tech-robotics',
    index: '03',
    title: 'Advanced Robotics',
    category: 'Electro-Fluidic Biomechanics',
    summary:
      'Carbon-weave tendons and Grade-5 titanium wrist actuators delivering human-equivalent compliance, whisper-quiet motion, and micro-newton force modulation.',
    deepSpec:
      'Every phalanx houses distributed strain gauges and piezoceramic micro-valves, bridging industrial payload power with delicate tactile grace.',
    specs: [
      { label: 'Degrees of Freedom', value: '27 Synchronized Axes' },
      { label: 'Tendon Tensile', value: '4.9 GPa Carbon Composite' },
      { label: 'Acoustic Floor', value: '< 18 dBA Load-Full' },
    ],
    visualType: 'image',
    imageSrc: '/src/assets/images/tech_advanced_robotics_1796950544140.jpg',
    imageAlt: 'Articulated matte-black titanium cybernetic robotic hand and micro-piston wrist actuator',
    accent: 'violet',
  },
  {
    id: 'tech-integration',
    index: '04',
    title: 'Cybernetic Integration',
    category: 'Neuro-Vascular Symbiosis',
    summary:
      'Closed-loop homeostatic coupling that unifies neural telemetry, skeletal load paths, and metabolic thermal regulation into a single coherent organism.',
    deepSpec:
      'Osseointegrated titanium anchors disperse mechanical shear evenly into cortical bone while optical conduits carry power and sensory data simultaneously.',
    specs: [
      { label: 'Anchor Interface', value: 'Porous Trabecular Ti-6Al-4V' },
      { label: 'Feedback Latency', value: '0.85 ms Bidirectional' },
      { label: 'Thermal Drift', value: '+0.11 °C Steady State' },
    ],
    visualType: 'svg-integration',
    accent: 'violet',
  },
];

export interface ShowcaseItem {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  layers?: {
    id: string;
    label: string;
    note: string;
    coords: { x: number; y: number };
  }[];
}

export const SHOWCASES: ShowcaseItem[] = [
  {
    id: 'showcase-core',
    chapter: '01. Photonic Synaptic Core',
    title: 'Light-speed cognition anchored inside an obsidian cryo-chamber.',
    subtitle: 'Subterranean Research Wing · Core Bay 04',
    description:
      'Replacing silicon bottlenecks with interferometric photon waveguides, the Synaptic Core processes spatial perception, linguistic intent, and motor kinematics in parallel light pulses.',
    imageSrc: '/src/assets/images/showcase_synaptic_core_1796950544533.jpg',
    imageAlt: 'Subterranean obsidian cybernetic laboratory housing a suspended photonic quantum-neural core cylinder',
    metrics: [
      { label: 'Compute Density', value: '1.2 PetaFLOPS / cm³' },
      { label: 'Synaptic Energy', value: '0.18 pJ / Operation' },
      { label: 'Chamber Temp', value: '77.4 K Stabilized' },
    ],
  },
  {
    id: 'showcase-chassis',
    chapter: '02. Bionic Endoskeleton Architecture',
    title: 'Precision titanium vertebrae engineered to mirror biological grace.',
    subtitle: 'Kinematic Rig · Axial Alignment Series',
    description:
      'Suspended inside an optical calibration gantry, each NEXUS chassis is stress-mapped across 42 articulated spinal and scapular segments prior to neural coupling.',
    imageSrc: '/src/assets/images/showcase_bionic_chassis_1796950545151.jpg',
    imageAlt: 'Cybernetic humanoid endoskeleton spine and shoulder assembly suspended in an obsidian calibration rig',
    metrics: [
      { label: 'Axial Segments', value: '42 Articulated Nodes' },
      { label: 'Frame Mass', value: '18.4 kg Full Torso' },
      { label: 'Alignment Tolerance', value: '± 4.0 µm Laser' },
    ],
    layers: [
      {
        id: 'spine',
        label: 'Axial Frame',
        note: 'Machined Ti-6Al-4V vertebral stack with internal optical bus channels.',
        coords: { x: 50, y: 36 },
      },
      {
        id: 'actuation',
        label: 'Muscle Weave',
        note: 'Braided carbon-polymer electro-fluidic fibers mimicking scapular tension.',
        coords: { x: 35, y: 44 },
      },
      {
        id: 'telemetry',
        label: 'Optical Calibration',
        note: 'Dual-axis cyan laser reference planes tracking sub-micron structural load.',
        coords: { x: 50, y: 24 },
      },
    ],
  },
  {
    id: 'showcase-symbiosis',
    chapter: '03. Co-Adaptive Human-Machine Lab',
    title: 'Where biological intuition and synthetic precision meet across light.',
    subtitle: 'Optical Interface Bench · Protocol 09',
    description:
      'Rather than forcing humans to learn machine syntax, NEXUS interfaces adapt continuously to individual micro-tremors, gaze rhythms, and neural signatures.',
    imageSrc: '/src/assets/images/showcase_human_machine_lab_1796950544473.jpg',
    imageAlt: 'Human hand and titanium cybernetic prosthetic hand reaching across a glowing cyan optical light plane',
    metrics: [
      { label: 'Adaptation Window', value: '14 Minutes Initial Sync' },
      { label: 'Tactile Fidelity', value: '2,400 Sensors / cm²' },
      { label: 'Drift Compensation', value: 'Autonomous Continuous' },
    ],
  },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Biological Fidelity',
    body: 'Synthetic hardware should never feel foreign to the nervous system. Every contour, compliance curve, and latency budget is derived from human anatomy.',
  },
  {
    index: '02',
    title: 'Deterministic Safety',
    body: 'Autonomous augmentation demands verifiable bounds. Physical force limits and neural signal isolation are enforced in hardware before software executes.',
  },
  {
    index: '03',
    title: 'Symbiotic Evolution',
    body: 'We do not build replacements for humanity—we build instruments that extend perception, restore mobility, and expand what human cognition can reach.',
  },
];
