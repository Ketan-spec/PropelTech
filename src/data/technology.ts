import { TechnologyPillar } from '../types';

export interface TechnologyMetric {
  value: string;
  unit: string;
  label: string;
  description: string;
}

export interface ComparisonDimension {
  category: string;
  traditionalIntegrators: string;
  purposeEngineered: string;
}

export interface PeripheralModule {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  iconName: string;
  specs: { label: string; value: string }[];
  highlight: string;
}

export const TECHNOLOGY_METRICS: TechnologyMetric[] = [
  {
    value: '3.4:1',
    unit: 'RATIO',
    label: 'Payload-to-Chassis Efficiency',
    description: 'Advanced composite & high-yield alloy topology delivers class-leading structural strength-to-tare weight.'
  },
  {
    value: '< 14',
    unit: 'DAYS',
    label: 'Deployment Velocity (Site PoC)',
    description: 'Rapid zero-infrastructure mapping and plug-and-play fieldbus I/O minimizes operational downtime.'
  },
  {
    value: '18,500',
    unit: 'HOURS',
    label: 'Target MTBF Operational Life',
    description: 'Industrial-duty cycloidal drives, sealed IP65 bearings, and continuous thermal-vibration self-diagnostics.'
  },
  {
    value: '< 1.0',
    unit: 'MS',
    label: 'Deterministic Trajectory Loop',
    description: 'Real-time 1kHz motion solve rate for closed-loop oscillation damping and dynamic obstacle evasion.'
  }
];

export const THREE_CORE_PILLARS: TechnologyPillar[] = [
  {
    id: 'adaptive-navigation',
    name: 'Adaptive Autonomous Navigation & Fleet Intelligence',
    category: 'Dynamic SLAM, Sensor Fusion & Edge Compute',
    description: 'Deterministic multi-agent kinematic coordination governed by high-density 3D LiDAR SLAM, low-latency visual-inertial odometry, and decentralized edge-computed path arbitration—operating seamlessly without floor markings, magnets, or reflective targets.',
    iconName: 'Bot',
    subsystems: [
      {
        name: 'Dynamic 3D Multi-Sensor Fusion',
        description: 'Synchronized intake of multi-plane solid-state LiDAR, dual global shutter stereo depth cameras, and 6-DOF IMU arrays processed over a unified kinematic Kalman filter.'
      },
      {
        name: 'Decentralized Multi-Agent Orchestration',
        description: 'Peer-to-peer trajectory arbitration and conflict resolution algorithms preventing line deadlock in ultra-dense aisle intersections.'
      },
      {
        name: 'Real-Time Dynamic Obstacle Predictive Evasion',
        description: 'Velocity-vector extrapolation predicts paths of personnel, forklifts, and overhead cranes, generating jerk-bounded S-curve detour paths in real-time.'
      },
      {
        name: 'Hard-Real-Time Edge Motion Computing',
        description: 'Dual-isolated compute architecture isolating safety-critical CANopen/EtherCAT motor loop timing from high-level perception algorithms.'
      }
    ],
    engineeringPrinciples: [
      'Zero-Infrastructure Localization: ±2.0mm repeatable positioning without fiducials or floor tape',
      'Dynamic Relocalization latency under 120ms during sudden optical occlusion events',
      'Fail-safe trajectory deceleration within certified SIL-2 safety envelope boundaries'
    ]
  },
  {
    id: 'vertically-integrated-materials',
    name: 'Vertically Integrated Material & Structural Engineering',
    category: 'Polymer Synthesis, Lightweight Composites & FEA Rigidity',
    description: 'We eliminate the limitations of off-the-shelf catalog chassis. By formulating our own specialized composite matrix structures, vibration-damping elastomeric mounts, and high-load transmission interfaces in-house, our platforms achieve exceptional structural rigidity and longevity.',
    iconName: 'Wrench',
    subsystems: [
      {
        name: 'In-House Carbon-Polymer Composite Chassis',
        description: 'Continuous-strand composite molding engineered with tuned anisotropic stiffness vectors to maximize torsional rigidity under extreme asymmetric loading.'
      },
      {
        name: 'Acoustic & Harmonic Vibration Isolation',
        description: 'Custom molded multi-durometer elastomer isolation bushings absorbing mechanical impact from floor expansion joints and rough industrial transitions.'
      },
      {
        name: 'Finite Element Analyzed (FEA) Structural Skeleton',
        description: 'Topology-optimized structural ribbing minimizing chassis mass while preserving structural factor of safety >3.5x under maximum dynamic payload braking.'
      },
      {
        name: 'High-Torque Zero-Backlash Transmissions',
        description: 'Precision cycloidal reduction gearheads with integrated continuous magnetic encoders designed for million-cycle continuous manufacturing duty.'
      }
    ],
    engineeringPrinciples: [
      'Chassis torsional deflection capped at <0.05 mm per kN·m applied moment',
      'Operating temperature tolerance across -20°C to +65°C without material creep or fatigue embrittlement',
      'Hermetically sealed IP65 ingress protection for harsh metal-chip and coolants-spray environments'
    ]
  },
  {
    id: 'modular-automation',
    name: 'Modular Automation & Subsystem Interoperability',
    category: 'Interchangeable End-Effectors, Fieldbus & ERP/WMS API',
    description: 'A modular, open-standard mechatronic architecture allowing rapid reconfiguration across heavy pallet lifting, roller-deck conveyor handoffs, articulated robotic arm tending, and direct enterprise software synchronization without proprietary lock-in.',
    iconName: 'Cpu',
    subsystems: [
      {
        name: 'Universal Quick-Change Tooling Interface',
        description: 'Standardized mechanical-pneumatic-electrical docking plate enabling automated tool exchange between lifting masts, roller conveyors, and custom fixtures in <30 seconds.'
      },
      {
        name: 'Bi-Directional Automated Induction Stations',
        description: 'Smart transfer station interfaces with optical handshake protocol and active motorized alignment roller tables for seamless line-side inventory flow.'
      },
      {
        name: 'Unified Industrial Fieldbus Busway',
        description: 'Standardized internal EtherCAT, PROFINET, and CANopen backplane architecture allowing hot-swapping modular third-party industrial peripherals.'
      },
      {
        name: 'RESTful & MQTT Enterprise Integration Core',
        description: 'Direct bi-directional API connective layer interfacing natively with SAP, Oracle WMS, Manhattan Associates, Siemens MES, and legacy SCADA architectures.'
      }
    ],
    engineeringPrinciples: [
      'Sub-millimeter mechanical docking repeat tolerance (X/Y: ±0.5mm, Yaw: ±0.1°)',
      'Deterministic communication jitter < 15 microseconds across internal servo nodes',
      'VDA 5050 standard compliant communication interface for multi-vendor fleet management interoperability'
    ]
  }
];

export const COMPARISON_DATA: ComparisonDimension[] = [
  {
    category: 'Chassis & Structural Architecture',
    traditionalIntegrators: 'Off-the-shelf welded steel box frames with excess tare weight, high center of gravity, and rigid fixed dimensions that cannot adapt to narrow aisle layouts.',
    purposeEngineered: 'Bespoke topology-optimized composite/alloy chassis designed around exact payload CG, maximizing strength-to-weight ratio and reducing power draw.'
  },
  {
    category: 'Component Supply Chain & Tooling',
    traditionalIntegrators: 'Dependent on 3rd-party catalog suppliers; multi-month lead times for custom tooling, non-standard brackets, and specialized elastomeric grippers.',
    purposeEngineered: 'Vertically integrated in-house formulation, molding, and rapid CNC machining. Custom end-effectors and tooling prototypes delivered in days.'
  },
  {
    category: 'Software-to-Hardware Co-Design',
    traditionalIntegrators: 'Layered third-party software stacks patched onto generic hardware bases, causing latency bottlenecks, driver incompatibilities, and obscure fault states.',
    purposeEngineered: 'Unified co-design: Low-level motor firmware, dynamic SLAM, safety logic, and fleet telemetry are engineered collaboratively on native hardware.'
  },
  {
    category: 'Industrial Safety Architecture',
    traditionalIntegrators: 'Safety laser scanners bolted onto legacy AGV bases as discrete add-ons, often causing abrupt emergency stops and payload destabilization.',
    purposeEngineered: 'Integrated SIL-3 / PL-e safety architecture with smooth dynamic envelope reduction, adaptive braking profiles, and full zero-jerk safety deceleration.'
  },
  {
    category: 'Enterprise Integration & Open Standards',
    traditionalIntegrators: 'Proprietary software silos requiring expensive middleware licenses and custom translator gateways for ERP/WMS synchronization.',
    purposeEngineered: 'Native VDA 5050 compliance with high-throughput REST, MQTT, and OPC-UA interfaces for frictionless enterprise stack connection.'
  }
];

export const PERIPHERAL_MODULES: PeripheralModule[] = [
  {
    id: 'payload-handoff',
    title: 'Automated Payload Handoff & Smart Docking',
    subtitle: 'High-Precision Physical & Electrical Transfer',
    category: 'CONVEYANCE & CHARGING',
    description: 'Precision mechanical indexing pins, optical infrared handshake transceivers, and high-amperage automated contact charging pads that replenish 80% battery capacity in 22 minutes during scheduled load cycles.',
    iconName: 'ArrowRight',
    specs: [
      { label: 'Docking Repeatability', value: '±0.5 mm' },
      { label: 'Charge Current', value: 'Up to 200A Fast-DC' },
      { label: 'Transfer Interface', value: 'Active Motorized Roller / Lift' }
    ],
    highlight: 'Continuous 24/7 Autonomous Operation'
  },
  {
    id: 'telemetry-health',
    title: 'Intelligent Fleet Telemetry & Predictive Health',
    subtitle: '1kHz Subsystem Diagnostics & Digital Twin',
    category: 'PREDICTIVE MAINTENANCE',
    description: 'Edge-computed Fast Fourier Transform (FFT) vibration spectral analysis on drive cycloids, continuous motor stator thermal modeling, and real-time battery cell impedance monitoring to flag maintenance needs before downtime occurs.',
    iconName: 'Activity',
    specs: [
      { label: 'Sampling Bandwidth', value: '1,000 Hz Subsystem Bus' },
      { label: 'Analytics Pipeline', value: 'Edge Inference + Cloud Sync' },
      { label: 'Fault Warning Window', value: '72+ Hours Ahead of Failure' }
    ],
    highlight: 'Eliminates Unscheduled Line Stoppages'
  },
  {
    id: 'safety-systems',
    title: 'Active & Passive Industrial Safety Systems',
    subtitle: 'Certified SIL-3 / Cat 4 / PL-e Multi-Zone Protection',
    category: 'OPERATOR SAFEGUARD',
    description: 'Multi-plane safety LiDAR fields dynamically adjusted in real-time based on payload mass and instantaneous velocity, complemented by tactile contact bumpers, dual-channel E-stop bus, and acoustic-visual direction indicators.',
    iconName: 'ShieldCheck',
    specs: [
      { label: 'Safety Compliance', value: 'ISO 3691-4 & ANSI/RIA R15.08' },
      { label: 'LiDAR Safety Field', value: '360° Multi-Plane Adaptive' },
      { label: 'Hardware Redundancy', value: 'Dual-Channel Safety PLC' }
    ],
    highlight: 'Human-Safe Zero-Fencing Collaborative Operation'
  },
  {
    id: 'custom-tooling',
    title: 'Custom Tooling & Dynamic Gripping',
    subtitle: 'Elastomer-Formulated High-Traction End-Effectors',
    category: 'APPLICATION-TAILORED HANDLING',
    description: 'Custom formulated polyurethane and silicone vacuum suction arrays, compliant mechanical fingers, and magnetic active chucks engineered for delicate, polished, oily, or asymmetric automotive and aerospace components.',
    iconName: 'Sliders',
    specs: [
      { label: 'Material Durometer', value: 'Shore 30A to 95A Custom' },
      { label: 'Grip Force Control', value: 'Closed-Loop Force Feedback' },
      { label: 'Surface Protection', value: 'Non-Marring / ESD Safe' }
    ],
    highlight: 'Damage-Free High-Acceleration Part Transfer'
  }
];
