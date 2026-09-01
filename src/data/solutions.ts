import { SolutionItem } from '../types';

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'amr-agv',
    code: 'SOL.01 // AUTONOMOUS MATERIAL TRANSPORT',
    title: 'AMR & AGV Systems',
    subtitle: 'Autonomous Mobile Robots',
    category: 'AUTONOMOUS MATERIAL TRANSPORT',
    tag: 'IN ACTIVE DEVELOPMENT',
    shortDescription: 'Autonomous ground robots for material transport across production and warehouse floors.',
    fullDescription: 'Moving carts, pallets, and heavy components across a plant floor manually is slow, inconsistent, and hard on your people. We design autonomous mobile robots that handle that transport on their own — navigating your floor, lifting and carrying real industrial loads, and running shift after shift without manual intervention.',
    iconName: 'Truck',
    potentialApplications: [
      'Moving heavy carts and trolleys between production and storage areas',
      'Line-side replenishment of parts and components during assembly',
      'Pallet and container transport across warehouse and logistics floors',
      'Reducing manual pushing, towing, and forklift trips on the shop floor'
    ],
    engineeringConsiderations: [
      'Reliable navigation and obstacle-awareness in spaces shared with people and other equipment',
      'Battery systems sized for real multi-shift duty cycles, not just a spec-sheet number',
      'Structural and lifting design built around your actual load geometry and weight, not a generic chassis',
      'Safety-first design, with people working nearby as the default assumption'
    ],
    keyCapabilities: [
      '3D LiDAR SLAM Navigation',
      'Custom Underride Lifting Platforms',
      'LiFePO4 Multi-Shift Power Architecture',
      'ISO 3691-4 Mobile Robot Safety'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'automation-integration',
    code: 'SOL.02 // AUTOMATION & INTEGRATION',
    title: 'Automation & Integration',
    subtitle: 'Controls & Fleet Software',
    category: 'AUTOMATION & INTEGRATION',
    tag: 'ENGINEERING FOCUS',
    shortDescription: 'Safety-oriented controls, fleet software, and plant integration for autonomous hardware.',
    fullDescription: 'A robot that can\'t talk to the rest of your plant is just an expensive cart. We build the controls and software layer that lets autonomous systems coordinate with each other and plug into how your operation already runs — your WMS, your ERP, your existing line.',
    iconName: 'Cpu',
    potentialApplications: [
      'Coordinating multiple robots on the same floor without collisions or bottlenecks',
      'Connecting robot activity to your existing WMS, MES, or ERP systems',
      'Real-time visibility into where material is and where it\'s headed',
      'Safety interlocks between automated systems and human-operated equipment'
    ],
    engineeringConsiderations: [
      'Software built to start with one robot and scale to a fleet without a rebuild',
      'Clear, auditable safety logic',
      'Integration designed around your existing systems, not a rip-and-replace',
      'Realistic uptime and fault-recovery planning'
    ],
    keyCapabilities: [
      'Centralized Fleet Traffic Management',
      'WMS / MES / ERP API Handshakes',
      'Real-Time Material Tracking & Dashboards',
      'Deterministic Safety Interlocks'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'aerial-uav',
    code: 'SOL.03 // AERIAL & UAV SYSTEMS',
    title: 'Aerial & UAV Systems',
    subtitle: 'Unmanned Aerial Platforms',
    category: 'AERIAL & UAV SYSTEMS',
    tag: 'ENGINEERING FOCUS',
    shortDescription: 'Unmanned aerial platforms engineered for industrial inspection, site mapping, and surveillance.',
    fullDescription: 'Some inspection and monitoring work is faster, safer, and more thorough from the air. We design unmanned aerial platforms for facility inspection, mapping, and surveillance applications where sending a person up isn\'t practical.',
    iconName: 'Plane',
    potentialApplications: [
      'Facility and site inspection without scaffolding or lifts',
      'Aerial mapping and site surveys',
      'Perimeter monitoring and surveillance'
    ],
    engineeringConsiderations: [
      'Stable flight and control in real operating conditions',
      'Sensor and payload integration matched to the inspection task',
      'Safe operation around structures, equipment, and people'
    ],
    keyCapabilities: [
      'Thermal & High-Resolution Optical Payloads',
      'Autonomous Waypoint & Perimeter Missions',
      'Robust Industrial Airframe Engineering',
      'Secure Live Video & Telemetry Downlink'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80'
  }
];
