import { TechnologyPillar } from '../types';

export const TECHNOLOGY_PILLARS: TechnologyPillar[] = [
  {
    id: 'mechanical-engineering',
    name: 'Mechanical Engineering',
    category: 'Structural Rigidity & Actuation',
    description: 'The foundation of all PropelTech systems is robust mechanical engineering designed to withstand high industrial fatigue loads while ensuring structural stiffness and zero backlash.',
    iconName: 'Wrench',
    subsystems: [
      {
        name: 'Kinematic Mechanisms',
        description: 'Optimized multi-linkage geometries, low-friction linear ball rails, and zero-backlash harmonic gear sets engineered for high-precision movement.'
      },
      {
        name: 'High-Integrity Structures',
        description: 'FEA-optimized high-yield structural steel and extruded aluminum chassis designed for high stiffness-to-weight ratios.'
      },
      {
        name: 'Actuation Systems',
        description: 'Heavy-duty servo-electric ballscrews, low-noise planetary gearboxes, and precision pneumatic assist cylinders.'
      },
      {
        name: 'Load-Bearing Interfaces',
        description: 'Modular mounting interfaces, dual-clamping safety collars, and certified load-bearing articulation bearings.'
      }
    ],
    engineeringPrinciples: [
      'Finite Element Analysis (FEA) under dynamic load cycles',
      'Structural deflection limits of <0.1mm per meter span under full load',
      'Thermal expansion compensation for industrial factory ambient swings'
    ]
  },
  {
    id: 'robotics',
    name: 'Robotics',
    category: 'Kinematics & Motion Control',
    description: 'Robotic architectures engineered for human-collaborative safety, multi-axis reach envelopes, and rapid cycle repeatability.',
    iconName: 'Bot',
    subsystems: [
      {
        name: 'Motion Systems',
        description: 'Synchronized multi-axis trajectory planning with smooth S-curve velocity profiles to eliminate load oscillation.'
      },
      {
        name: 'Manipulation & Gripping',
        description: 'Compliant pneumatic, mechanical, and magnetic end-effector tools tailored to specialized industrial workpiece profiles.'
      },
      {
        name: 'Positioning Kinematics',
        description: 'Forward and inverse kinematic solvers providing continuous sub-millimeter positional repeatability.'
      },
      {
        name: 'Robotic Assistance',
        description: 'Zero-gravity manual float modes with multi-axis force-torque sensor feedback for intuitive human guidance.'
      }
    ],
    engineeringPrinciples: [
      'Singularity avoidance algorithms in 6-DOF and gantry kinematics',
      'Continuous torque feedback monitoring at every articulation joint',
      'Virtual boundary envelope limiting (software & hardware interlocks)'
    ]
  },
  {
    id: 'automation',
    name: 'Industrial Automation',
    category: 'Sensors, Controllers & Integration',
    description: 'Deterministic control architectures connecting field sensors, industrial PLCs, and supervisory systems with high industrial uptime.',
    iconName: 'Cpu',
    subsystems: [
      {
        name: 'Industrial Sensors',
        description: 'High-resolution optical encoders, inductive proximity arrays, laser distance meters, and load cell arrays.'
      },
      {
        name: 'Programmable Controllers',
        description: 'Real-time deterministic industrial PLCs and motion controllers executing millisecond scan loops.'
      },
      {
        name: 'System Integration',
        description: 'Seamless integration with plant-level SCADA, MES systems, and existing legacy machine lines via OPC-UA and fieldbuses.'
      },
      {
        name: 'Fieldbus Networking',
        description: 'Deterministic communication using standard industrial protocols including EtherCAT, PROFINET, and Ethernet/IP.'
      }
    ],
    engineeringPrinciples: [
      'Fail-safe distributed I/O modules with self-diagnostic wire-break detection',
      'Noise-immune differential signaling in electrically harsh manufacturing environments',
      'Modular code architecture conforming to IEC 61131-3 PLC standards'
    ]
  },
  {
    id: 'intelligent-control',
    name: 'Intelligent Control',
    category: 'Feedback & Motion Coordination',
    description: 'Advanced closed-loop algorithms providing adaptive load balancing, trajectory compensation, and continuous health monitoring.',
    iconName: 'Activity',
    subsystems: [
      {
        name: 'Closed-Loop Feedback',
        description: 'High-frequency position and velocity loops with real-time disturbance rejection and payload inertia adaptation.'
      },
      {
        name: 'Health & Vibration Monitoring',
        description: 'Continuous monitoring of motor drive temperatures, bearing vibration signatures, and hydraulic pressures.'
      },
      {
        name: 'Motion Coordination',
        description: 'Multi-device synchronized motion avoiding mechanical collisions and smoothing energy consumption peaks.'
      },
      {
        name: 'Process Optimization',
        description: 'Algorithmic tuning to minimize cycle times while maintaining acceleration profiles within safe structural limits.'
      }
    ],
    engineeringPrinciples: [
      'Real-time digital twin state estimation for predictive kinematic feedback',
      'Dynamic center-of-gravity recalculation during asymmetric lifting maneuvers',
      'Autonomous safe-stop trajectory generation upon path deviation'
    ]
  }
];

export const SAFETY_PRINCIPLES = [
  {
    title: 'Hardware-Level Fail-Safe Mechanics',
    description: 'Physical spring-applied, electro-magnetically released holding brakes that mechanically lock upon any power interruption or E-stop event.'
  },
  {
    title: 'Dual-Channel Redundancy',
    description: 'Dual-channel safety circuits for critical emergency stops, gate interlocks, and velocity-limiting sensors.'
  },
  {
    title: 'Dynamic Envelope Containment',
    description: 'Programmable soft safety zones coupled with redundant hardware limit switches to prevent mechanical over-travel.'
  },
  {
    title: 'Predictive Overload Prevention',
    description: 'Integrated multi-axis load cells continuously verifying that dynamic stresses remain well within engineered structural safety factors.'
  }
];
