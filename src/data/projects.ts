import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'robotic-lifting-system',
    title: 'Industrial Robotic Lifting System',
    status: 'DEVELOPMENT',
    statusDescription: 'Active engineering prototype development & kinematic testing',
    shortDescription: 'A conceptual multi-axis platform exploring automated lifting and adaptive load positioning for demanding industrial factory floors.',
    overview: 'The Industrial Robotic Lifting System platform is PropelTech’s primary development initiative exploring high-payload automated manipulation. By combining a rigid articulating robotic kinematic structure with high-resolution force-torque sensing, the platform aims to deliver human-guided zero-gravity positioning alongside autonomous pick-and-place trajectories.',
    industrialChallenge: 'Industrial assembly floors frequently handle heavy assemblies (powertrain modules, large cast housings, weldments) that strain human operators or require slow, multi-person overhead crane rigging. Current options are either completely manual (high injury risk) or rigid single-purpose fixed automation (expensive and inflexible).',
    engineeringApproach: 'We are developing a modular articulating lifting arm utilizing high-torque planetary cycloidal drives, an integrated 6-axis load sensor at the tool flange, and an intuitive operator hand-guide interface. The control software implements active gravity compensation and virtual guidance corridors.',
    systemArchitecture: [
      {
        layer: 'Mechanical & Structural',
        components: [
          'Modular high-tensile steel articulating arm linkages',
          'Heavy-duty cycloidal drive joints with integrated mechanical holding brakes',
          'Counterbalanced spring-assisted base pivot'
        ]
      },
      {
        layer: 'Sensing & Kinematics',
        components: [
          '6-axis force-torque sensor at wrist tool interface',
          'Dual absolute optical encoders per joint (input & output side)',
          'Continuous real-time payload center-of-gravity estimator'
        ]
      },
      {
        layer: 'Control & Operator Interface',
        components: [
          'Real-time deterministic Linux motion controller running at 1kHz',
          'Capacitive touch human-guidance handle with enable switch',
          'Visual status HUD showing load status, limits, and axis orientations'
        ]
      }
    ],
    technologyStack: [
      'Cycloidal Gear Reduction',
      'EtherCAT Fieldbus',
      'Real-time Linux Kinematic Engine',
      '6-Axis Force-Torque Feedback',
      'Spring-Applied Failsafe Brakes'
    ],
    developmentMilestones: [
      {
        phase: 'Kinematic & FEA Simulation',
        status: 'COMPLETED',
        description: 'Multi-body dynamic simulations and structural stress analysis under maximum rated payload conditions.'
      },
      {
        phase: 'Joint Actuator Bench Testing',
        status: 'COMPLETED',
        description: 'Thermal, torque, and backlash characterization of cycloidal gearboxes and servo motors.'
      },
      {
        phase: 'Full-Scale Prototype Assembly',
        status: 'IN_PROGRESS',
        description: 'Fabrication of physical arm linkages and integration of the 6-DOF kinematic chain.'
      },
      {
        phase: 'Closed-Loop Force Control Validation',
        status: 'PLANNED',
        description: 'Empirical testing of zero-gravity floating mode and operator impedance control.'
      }
    ],
    targetApplications: [
      'Automotive engine and battery pack installation',
      'Heavy casting and forging staging at machining centers',
      'Repetitive packaging and end-of-line palletization'
    ],
    targetParameters: [
      { label: 'Target Payload Capacity', value: '250', unit: 'kg' },
      { label: 'Target Working Radius', value: '2,800', unit: 'mm' },
      { label: 'Target Positional Repeatability', value: '±0.15', unit: 'mm' },
      { label: 'Control Loop Frequency', value: '1,000', unit: 'Hz' }
    ],
    nextSteps: [
      'Finalize physical wiring harness integration for 6-axis prototype.',
      'Calibrate force-torque drift compensation filters.',
      'Initiate structured laboratory cycle endurance testing.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'heavy-load-positioning',
    title: 'Automated Heavy Load Positioning',
    status: 'CONCEPT',
    statusDescription: 'Exploratory engineering concept & architectural modeling',
    shortDescription: 'Exploring robotic and mechatronic approaches to controlled positioning of heavy industrial components with dynamic center-of-gravity compensation.',
    overview: 'This concept initiative investigates specialized mechatronic multi-point lifting and micro-positioning fixtures for massive components (1,000kg to 5,000kg range). The goal is to provide millimetric 6-DOF fine alignment for heavy machinery assembly without cumbersome manual lever hoists.',
    industrialChallenge: 'In shipbuilding, turbine manufacturing, and heavy structural engineering, mating heavy sub-assemblies requires millimeter-level alignment. Using conventional overhead cranes often leads to erratic swaying, binding of alignment pins, and prolonged labor hours.',
    engineeringApproach: 'Exploring a synchronized 4-point electro-mechanical hoist platform with integrated laser-triangulation distance sensors and automated tilt adjustment. The system distributes tension dynamically based on real-time load cell measurements.',
    systemArchitecture: [
      {
        layer: 'Rigging & Structural',
        components: [
          'High-capacity dual-reeved wire rope / ball screw actuators',
          'Self-equalizing load distribution spreader beam',
          'Articulating ball-joint mounting fixtures'
        ]
      },
      {
        layer: 'Metrology & Control',
        components: [
          'Multi-channel strain gauge load cells with 24-bit ADCs',
          'Dual laser distance sensors for pitch and roll measurement',
          'Autonomous tilt correction algorithm'
        ]
      }
    ],
    technologyStack: [
      'Multi-axis Synchronized Drives',
      'CANopen Sensor Network',
      'Laser Triangulation Sensors',
      'Dynamic Balancing Algorithms'
    ],
    developmentMilestones: [
      {
        phase: 'Conceptual Kinematic Modeling',
        status: 'COMPLETED',
        description: 'Mathematical formulation of 6-DOF load leveling and tension balancing.'
      },
      {
        phase: 'Scale Model Lab Rig',
        status: 'IN_PROGRESS',
        description: '1:5 scale laboratory test bench validating 4-point synchronized leveling.'
      },
      {
        phase: 'Full-Scale Actuator Sizing & Selection',
        status: 'PLANNED',
        description: 'Engineering detailed mechanical drawings for heavy industrial test fixture.'
      }
    ],
    targetApplications: [
      'Heavy generator and turbine rotor casing mating',
      'Locomotive bogie chassis positioning',
      'Large aerospace tool and mold staging'
    ],
    targetParameters: [
      { label: 'Target Payload Class', value: '2,500 - 5,000', unit: 'kg' },
      { label: 'Target Leveling Precision', value: '±0.05', unit: 'degrees' },
      { label: 'Vertical Micro-Feed Rate', value: '0.5 - 20', unit: 'mm/sec' }
    ],
    nextSteps: [
      'Complete lab-scale sensor fusion benchmarks.',
      'Review structural steel deflection simulations with external engineering peers.',
      'Draft preliminary actuator safety failure mode analyses (FMEA).'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'intelligent-material-handling',
    title: 'Intelligent Material Handling',
    status: 'R&D',
    statusDescription: 'Applied research & sensor-driven automation testing',
    shortDescription: 'Exploring sensor-driven automation approaches for future industrial material handling.',
    overview: 'PropelTech is conducting applied research into autonomous intralogistics transfer cells that combine vision-guided 2D/3D part recognition with high-speed gantry mechanics. The objective is to automate the destacking, sorting, and feeding of varied metal raw materials to CNC production machines.',
    industrialChallenge: 'Modern high-mix, low-volume manufacturing requires machine shops to frequently switch between different raw stock materials. Manual loading results in machine idle time and risk of dropping heavy billets.',
    engineeringApproach: 'Investigating a top-down 3D structured light camera paired with a custom high-rigidity Cartesian gantry and adaptive pneumatic/magnetic hybrid end-effector.',
    systemArchitecture: [
      {
        layer: 'Vision & Perception',
        components: [
          'Industrial 3D structured light camera',
          'Point-cloud segmentation and surface normal estimation',
          'Collision-free trajectory path planner'
        ]
      },
      {
        layer: 'Gantry Mechanics',
        components: [
          'Rack-and-pinion XYZ Cartesian gantry',
          'High-acceleration linear servomotors',
          'Hybrid vacuum/pneumatic gripper toolhead'
        ]
      }
    ],
    technologyStack: [
      '3D Point Cloud Processing',
      'Cartesian Gantry Kinematics',
      'Industrial Vision System',
      'PROFINET Real-time Control'
    ],
    developmentMilestones: [
      {
        phase: 'Vision Algorithm Benchmarking',
        status: 'COMPLETED',
        description: 'Testing part identification on reflective machined and oily raw steel surfaces.'
      },
      {
        phase: 'Integrated Vision-Gantry Test Cell',
        status: 'IN_PROGRESS',
        description: 'Building small-footprint demonstration gantry in laboratory environment.'
      },
      {
        phase: 'Cycle Time Optimization',
        status: 'PLANNED',
        description: 'Optimizing trajectory calculation latency to achieve <8s transfer cycle.'
      }
    ],
    targetApplications: [
      'Automated CNC lathe and milling machine tending',
      'Sheet metal laser cutter loading and scrap offloading',
      'Automated inspection table feeding'
    ],
    targetParameters: [
      { label: 'Target Cycle Time', value: '< 10', unit: 'sec' },
      { label: 'Target Payload Range', value: '10 - 75', unit: 'kg' },
      { label: 'Vision Identification Time', value: '< 250', unit: 'ms' }
    ],
    nextSteps: [
      'Refine optical lighting filtration for high-specularity steel parts.',
      'Benchmark hybrid gripper release speeds.',
      'Develop standard OPC-UA machine interface block.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'adaptive-end-effector',
    title: 'Adaptive End-Effector Tooling',
    status: 'CONCEPT',
    statusDescription: 'Concept exploration for high-mix payload architectures',
    shortDescription: 'Exploring modular pneumatic and mechanical gripping interfaces capable of rapid geometric adaptation.',
    overview: 'This concept focuses on developing multi-modal gripping tools that eliminate manual tool changes on industrial robotic manipulators when shifting between delicate sheet panels and heavy rough-forged cylinders.',
    industrialChallenge: 'Industrial robots often spend excessive cycle time docking and swapping specialized end-effectors, increasing tooling costs and programming overhead.',
    engineeringApproach: 'Exploring a unified toolhead incorporating multi-zone vacuum suction cups, independent pneumatic parallel jaws, and integrated proximity sensors with rapid auto-coupling.',
    systemArchitecture: [
      {
        layer: 'Mechanical Toolhead',
        components: [
          'Anodized aerospace aluminum body with ISO robot tool flange',
          'Pneumatic parallel grippers with adjustable stroke',
          'Integrated air manifold with digital pressure regulation'
        ]
      }
    ],
    technologyStack: [
      'IO-Link Smart Sensors',
      'Pneumatic Pressure Profiling',
      'Rapid Tool Exchange Interface',
      'ISO 9409-1 Flange Standards'
    ],
    developmentMilestones: [
      {
        phase: 'CAD Mechanical Design',
        status: 'COMPLETED',
        description: 'Complete 3D solid model and mass distribution calculations.'
      },
      {
        phase: 'Prototype Tooling Fabrication',
        status: 'IN_PROGRESS',
        description: 'Machining prototype components for laboratory grip force testing.'
      }
    ],
    targetApplications: [
      'Mixed-part logistics and palletizing lines',
      'Flexible stamping press tending',
      'Assembly line multi-part insertion'
    ],
    targetParameters: [
      { label: 'Toolhead Weight', value: '< 4.5', unit: 'kg' },
      { label: 'Grip Force Range', value: '50 - 1,200', unit: 'N' },
      { label: 'Sensor Response Time', value: '< 2', unit: 'ms' }
    ],
    nextSteps: [
      'Conduct static grip force validation on oily sheet metal.',
      'Finalize integrated IO-Link sensor firmware.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80'
  }
];
