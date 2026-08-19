import { SolutionItem } from '../types';

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'industrial-lifting',
    title: 'Industrial Lifting',
    category: 'Kinematics & Load Control',
    shortDescription: 'Engineering approaches for controlled lifting and positioning of industrial loads.',
    fullDescription: 'PropelTech is engineering specialized lifting architectures designed to safely manage high-mass components with millimeter-precision kinematics. By coupling rigid structural mechanics with closed-loop actuation, our approaches aim to reduce mechanical strain, minimize cycle times, and eliminate hazardous manual hoisting risks.',
    iconName: 'ArrowUpCircle',
    potentialApplications: [
      'Heavy powertrain and chassis fixture positioning',
      'Structural sub-assembly manipulation in aerospace and defense',
      'Die and mold installation in stamping facilities',
      'Overhead bridge-assisted component staging'
    ],
    engineeringConsiderations: [
      'Dynamic center-of-gravity compensation during asymmetric load transitions',
      'Multi-stage mechanical fail-safe braking and anti-drop interlocks',
      'Structural deflection minimization under full rated payload cycles',
      'Low-inertia actuation mechanisms for responsive human-guided control'
    ],
    keyCapabilities: [
      'Multi-axis kinetic positioning',
      'Load-sensing adaptive counterbalance',
      'Rigid gantry and articulating arm architectures',
      'Operator-assist force-guided controls'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'material-handling',
    title: 'Material Handling',
    category: 'Intralogistics & Flow',
    shortDescription: 'Solutions designed to improve the movement and handling of materials within industrial environments.',
    fullDescription: 'Engineered to optimize material flow between manufacturing cells, our material handling concepts focus on reducing transit bottlenecks, safeguarding sensitive surface finishes, and maintaining continuous operational velocity across high-throughput industrial facilities.',
    iconName: 'Boxes',
    potentialApplications: [
      'Raw material and sheet metal pallet transfer to CNC work centers',
      'In-process workpiece staging across multi-stage assembly lines',
      'Coil, cylinder, and roll handling for heavy converting operations',
      'Finished goods palletization and consolidation buffering'
    ],
    engineeringConsiderations: [
      'Vibration dampening to protect delicate or precision-machined payloads',
      'Modular track and gantry routing adaptable to varied plant footprints',
      'Continuous duty-cycle thermal dissipation in electro-mechanical drives',
      'Seamless mechanical handoff interfaces between automated stations'
    ],
    keyCapabilities: [
      'Synchronized multi-station material transfer',
      'High-durability continuous duty conveyors & shuttles',
      'Pneumatic and magnetic load-gripping interfaces',
      'Integrated buffer and queue management mechanics'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'robotic-assistance',
    title: 'Robotic Assistance',
    category: 'Collaborative Automation',
    shortDescription: 'Robotic systems designed to support demanding, repetitive and precision-critical operations.',
    fullDescription: 'Our robotic assistance systems combine high-payload industrial robotics with intuitive operator interfaces. By transferring the physical burden of heavy manipulation from human operators to engineered robotic systems, industrial teams achieve higher consistency, improved ergonomics, and elevated throughput.',
    iconName: 'Bot',
    potentialApplications: [
      'Ergonomic heavy-part insertion during vehicle final assembly',
      'Repetitive machine loading and unloading in harsh foundry environments',
      'Precision weldment positioning and continuous re-orientation',
      'Assisted inspection manipulation for oversized components'
    ],
    engineeringConsiderations: [
      'Real-time force-torque feedback loop execution (<1ms response target)',
      'Spatial envelope containment and zoned speed regulation',
      'Intuitive zero-gravity float modes for fine human manual positioning',
      'High-repeatability kinematic joint calibration'
    ],
    keyCapabilities: [
      'Force-feedback collaborative manipulation',
      'Heavy-payload articulated arm mechanics',
      'Precision joint position resolvers and torque sensors',
      'Intuitive operator hand-guided teach pendants'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'custom-automation',
    title: 'Custom Automation',
    category: 'Mechatronics & Systems Integration',
    shortDescription: 'Application-specific engineering combining mechanical systems, sensing, control and automation.',
    fullDescription: 'When standard off-the-shelf industrial equipment cannot satisfy unique process constraints, PropelTech engineers bespoke mechatronic solutions. We combine structural design, custom end-effector tooling, distributed sensor architectures, and industrial PLC control into cohesive production cells.',
    iconName: 'Cpu',
    potentialApplications: [
      'Bespoke production cells with multi-process operations',
      'Specialized clamping and rotating fixtures for non-standard geometry',
      'Automated testing and quality verification staging cells',
      'Retrofit automation for legacy mechanical press and shear lines'
    ],
    engineeringConsiderations: [
      'Deterministic industrial fieldbus networking (EtherCAT, PROFINET)',
      'Modular mechanical framework design for future line reconfiguration',
      'Thermal and environmental sealing for dusty or wet manufacturing zones',
      'Comprehensive fault diagnostics and state-machine architecture'
    ],
    keyCapabilities: [
      'End-to-end bespoke cell design and mechanical engineering',
      'Custom pneumatic, hydraulic, and electromechanical tooling',
      'Integrated machine vision and dimensional verification staging',
      'Centralized PLC control cabinet architecture'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80'
  }
];
