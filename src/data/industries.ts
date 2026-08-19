import { IndustryItem } from '../types';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'automotive',
    name: 'Automotive',
    tagline: 'Precision positioning for modern vehicle assembly lines',
    description: 'Automotive production demands high-cadence, high-precision handling of heavy, complex geometries—from EV battery enclosures to complete chassis weldments.',
    potentialApplications: [
      'Battery pack and module loading into electric vehicle chassis',
      'Body-in-white sub-assembly transfer and clamping',
      'Engine and transmission line balancing and fixture insertion',
      'Wheel, tire, and suspension corner module assembly assistance'
    ],
    operationalChallenges: [
      'Preventing surface marring on class-A body panels and sensitive EV enclosures',
      'Maintaining sub-second cycle time synchronization with moving floor conveyors',
      'Accommodating rapid multi-model mixed production changeovers'
    ],
    relevantTechnologies: [
      'Multi-axis force-sensing robotic manipulators',
      'Custom compliant end-effector grippers',
      'Overhead rail lifting assist systems'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Machining',
    tagline: 'Streamlining machine tending and heavy workpiece flow',
    description: 'Precision machining and general manufacturing facilities face productivity losses and ergonomic strain when loading raw billets, castings, and heavy tooling into CNC machines.',
    potentialApplications: [
      'Heavy billet and casting loading into vertical and horizontal CNC machining centers',
      'Stamping press blank destacking and die changeover manipulation',
      'In-line dimensional inspection and staging table transfer',
      'Post-machining deburring and surface preparation fixture support'
    ],
    operationalChallenges: [
      'High ambient metal shavings, cutting fluids, and abrasive airborne particulate',
      'Constrained machine doorway access requiring compact articulating kinematics',
      'Repetitive strain injuries caused by manual crane or hoist operations'
    ],
    relevantTechnologies: [
      'Sealed kinematic joint bearings with IP-rated enclosures',
      'Pneumatic zero-gravity balancing lifters',
      'Quick-change modular clamping chucks'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'heavy-engineering',
    name: 'Heavy Engineering',
    tagline: 'High-tonnage load control and structural alignment',
    description: 'Heavy engineering sectors—including energy, shipbuilding, mining, and rail infrastructure—require the movement and micro-alignment of multi-ton steel weldments and forgings.',
    potentialApplications: [
      'Structural I-beam, tubular truss, and plate positioning for automated welding',
      'Turbine casing and generator rotor shaft alignment',
      'Locomotive bogie and heavy rail component transfer',
      'Pressure vessel shell rotation and seam positioning'
    ],
    operationalChallenges: [
      'Extremely high inertia loads requiring immense holding torque and fail-safe braking',
      'Hazardous staging zones requiring remote operator standoff distances',
      'Asymmetrical centers of gravity during multi-angle rotation'
    ],
    relevantTechnologies: [
      'High-capacity electro-hydraulic linear actuators',
      'Dual-redundant mechanical holding brakes',
      'Dynamic center-of-gravity calculation algorithms'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'logistics',
    name: 'Logistics & Intralogistics',
    tagline: 'Dynamic parcel, pallet, and container flow orchestration',
    description: 'Modern distribution hubs and factory warehouses require rapid, reliable physical handling of non-uniform freight, heavy totes, and bulk palletized inventory.',
    potentialApplications: [
      'Automated pallet breakdown and heavy case depalletization',
      'Intermediate buffer storage loading and vertical lift module staging',
      'Automated guided vehicle (AGV) load transfer station interfaces',
      'Specialized roll cage and drum handling'
    ],
    operationalChallenges: [
      'High continuous 24/7 duty cycle operational demands',
      'Variable package dimensions, packaging materials, and weight distributions',
      'Floor space constraints requiring tight turning radii and vertical optimization'
    ],
    relevantTechnologies: [
      'High-speed Cartesian gantry transfer cells',
      'Intelligent vacuum array and mechanical claw end-effectors',
      'Distributed optical sensor arrays for envelope verification'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  }
];
