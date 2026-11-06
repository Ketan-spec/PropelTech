import React, { useState, useEffect } from 'react';
import { Page, ProjectItem } from '../types';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { PROJECTS_DATA } from '../data/projects';
import { 
  ArrowRight, 
  Bot, 
  Cpu, 
  Wrench, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Radio,
  Sliders,
  Plane,
  Truck,
  Car,
  Warehouse,
  Factory,
  Shield,
  Layers,
  ArrowUpRight,
  X
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProject
}) => {
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);

  // Prevent background scroll and allow Escape key dismissal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBioModalOpen(false);
      }
    };
    if (isBioModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isBioModalOpen]);
  // 500kg-Class Underride Lifting AMR project
  const featuredProject = PROJECTS_DATA.find(p => p.id === 'proj-01') || {
    id: 'proj-01',
    title: '500kg-Class Underride Lifting AMR',
    status: 'In Development',
    category: 'Autonomous Mobile Robots (AMR)',
    shortDescription: 'An autonomous mobile robot engineered to drive under, lift, and transport heavy industrial carts across a warehouse floor — full battery, drivetrain, lifting-mechanism, and navigation design underway for continuous multi-shift operation.',
    fullDescription: 'An autonomous mobile robot engineered to drive under, lift, and transport heavy industrial carts across a warehouse floor — full battery, drivetrain, lifting-mechanism, and navigation design underway for continuous multi-shift operation.',
    technicalSpecs: [
      { label: 'Payload Capacity', value: '500 kg nominal' },
      { label: 'Navigation Architecture', value: '3D LiDAR SLAM + Dynamic Obstacle Evasion' },
      { label: 'Battery Chemistry', value: 'LiFePO4 Multi-Shift Continuous Duty' },
      { label: 'Safety Compliance', value: 'ISO 3691-4 Mobile Robot Standards' }
    ],
    timeline: 'Active Prototyping & Kinematic Bench Testing',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    tags: ['AMR', 'Underride Lift', '3D LiDAR', 'LiFePO4', '500kg Payload']
  };

  const scrollToCapabilities = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('capabilities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#F9F9F7] pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-slate-200">
        {/* Blueprint background grid */}
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl space-y-6">
            
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-amber-600"></span>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase font-mono">
                PROPELTECH // INDUSTRIAL AUTOMATION & PRECISION COMPONENTS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Engineering Industry.<br />
              <span className="text-amber-600">From Precision Components to Autonomous Systems.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl font-light">
              PropelTech engineers autonomous mobile robots (AMR/AGV), industrial automation, and aerial systems — alongside a long-standing line of precision rubber, sealing, and polymer components for industrial and pharmaceutical applications.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                id="hero-talk-to-engineer-btn"
                href="mailto:solutions@propeltech.co.in"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                TALK TO AN ENGINEER
              </a>

              <a
                id="hero-explore-engineering-btn"
                href="#capabilities"
                onClick={scrollToCapabilities}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
              >
                EXPLORE OUR ENGINEERING
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-16 md:py-20 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                INTRODUCTION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Engineering Autonomy, From First Principles.
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed font-light">
              PropelTech engineers physical solutions to real industrial problems — from autonomous mobile robots and plant automation to precision rubber and polymer components — approached the way hard engineering problems should be: load paths, material science, and real operating conditions worked out before a single line of marketing copy.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES (AMR & AGV, AUTOMATE, AERIAL, MATERIALS) */}
      <section id="capabilities" className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="CORE CAPABILITIES"
            title="Engineered Core Capabilities"
            description="Four engineering domains, one approach: autonomous ground robotics, plant automation, aerial systems, and precision material components."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Capability 1: AMR & AGV */}
            <div className="p-7 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Truck className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  01 // CAPABILITY
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  AMR & AGV
                </h3>
                <p className="mt-1 font-semibold text-xs text-slate-900">
                  Autonomous ground robots for material transport.
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed font-light">
                  Custom-engineered autonomous mobile robots and AGVs — underride lifting platforms, tow/tug systems, and payload carriers — designed around your actual floor layout, load geometry, and cycle-time targets.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>EXPLORE AMR/AGV ENGINEERING</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Capability 2: AUTOMATE */}
            <div className="p-7 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Cpu className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  02 // CAPABILITY
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  AUTOMATE
                </h3>
                <p className="mt-1 font-semibold text-xs text-slate-900">
                  Controls, fleet software, and plant integration.
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed font-light">
                  Safety-oriented control architecture, fleet management, and integration into WMS/MES/ERP systems — the layer that makes autonomous hardware usable on a live production floor.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>EXPLORE AUTOMATION</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Capability 3: AERIAL */}
            <div className="p-7 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Plane className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  03 // CAPABILITY
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  AERIAL
                </h3>
                <p className="mt-1 font-semibold text-xs text-slate-900">
                  Drones and UAV systems for inspection & surveillance.
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed font-light">
                  Unmanned aerial platforms engineered for industrial inspection, site mapping, and surveillance applications.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>EXPLORE AERIAL SYSTEMS</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Capability 4: MATERIALS & COMPONENTS */}
            <div className="p-7 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  04 // CAPABILITY
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  MATERIALS & COMPONENTS
                </h3>
                <p className="mt-1 font-semibold text-xs text-slate-900">
                  Precision rubber, sealing, and polymer engineering.
                </p>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed font-light">
                  Custom-engineered rubber, sealing, and polymer components for industrial and pharmaceutical applications — fluid seals, vibration mounts, and material science built over years of manufacturing experience.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    sessionStorage.setItem('solutions_active_tab', 'materials');
                    onNavigate('solutions');
                  }}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>EXPLORE MATERIALS ENGINEERING</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. APPLICATION SECTORS */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                APPLICATION SECTORS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Engineered for Industry.
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl font-light">
              Serving sectors where precision, safety, and reliability aren't optional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            
            {/* Sector 1: Automotive & EV Manufacturing */}
            <div className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-40 w-full overflow-hidden bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80" 
                    alt="Automotive & EV Manufacturing"
                    className="w-full h-full object-cover opacity-85" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Automotive & EV Manufacturing
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                    Autonomous material transport and automation for vehicle assembly and component lines.
                  </p>
                </div>
              </div>
            </div>

            {/* Sector 2: Warehousing & Intralogistics */}
            <div className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-40 w-full overflow-hidden bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" 
                    alt="Warehousing & Intralogistics"
                    className="w-full h-full object-cover opacity-85" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Warehousing & Intralogistics
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                    AMR/AGV systems for pallet, cart, and container flow across warehouse floors.
                  </p>
                </div>
              </div>
            </div>

            {/* Sector 3: Heavy Engineering & Manufacturing */}
            <div className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-40 w-full overflow-hidden bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" 
                    alt="Heavy Engineering & Manufacturing"
                    className="w-full h-full object-cover opacity-85" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Heavy Engineering & Manufacturing
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                    High-payload autonomous transport and positioning for heavy industrial components.
                  </p>
                </div>
              </div>
            </div>

            {/* Sector 4: Defense & Surveillance */}
            <div className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-40 w-full overflow-hidden bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80" 
                    alt="Defense & Surveillance"
                    className="w-full h-full object-cover opacity-85" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Defense & Surveillance
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                    Aerial platforms engineered for inspection, mapping, and surveillance applications.
                  </p>
                </div>
              </div>
            </div>

            {/* Sector 5: Pharmaceuticals & Medical Devices */}
            <div className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-40 w-full overflow-hidden bg-slate-900">
                  <img 
                    src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80" 
                    alt="Pharmaceuticals & Medical Devices"
                    className="w-full h-full object-cover opacity-85" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Pharmaceuticals & Medical Devices
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                    Precision elastomeric closures, stoppers, and polymer components for pharmaceutical and medical-device applications.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURE & TECHNOLOGY (4 cards) */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  ARCHITECTURE & TECHNOLOGY
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Engineering at the Core.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed font-light">
                PropelTech bridges structural mechanical design with modern robotic kinematics and deterministic fieldbus control. Our engineering foundation is built for extreme reliability and zero-backlash precision.
              </p>

              <div className="mt-8">
                <Button
                  variant="primary"
                  size="md"
                  href="#technology"
                  onClick={() => onNavigate('technology')}
                >
                  Explore Technology Stack
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Perception & Navigation */}
              <div className="p-6 bg-white border border-slate-200 hover:border-slate-400 transition-colors shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Radio className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Perception & Navigation</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  3D LiDAR-based SLAM navigation with real-time obstacle detection, engineered for dynamic, shared industrial floors.
                </p>
              </div>

              {/* Card 2: Power & Drivetrain */}
              <div className="p-6 bg-white border border-slate-200 hover:border-slate-400 transition-colors shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Zap className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Power & Drivetrain</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  LiFePO4 battery architecture sized for continuous multi-shift duty cycles, paired with precision drive-wheel motor selection for heavy payload classes.
                </p>
              </div>

              {/* Card 3: Mechanical & Lifting Design */}
              <div className="p-6 bg-white border border-slate-200 hover:border-slate-400 transition-colors shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Wrench className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Mechanical & Lifting Design</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  FEA-validated structural and lifting-mechanism design, engineered around real load geometries rather than generic payload ratings.
                </p>
              </div>

              {/* Card 4: Controls & Safety */}
              <div className="p-6 bg-white border border-slate-200 hover:border-slate-400 transition-colors shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <ShieldCheck className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Controls & Safety</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  Redundant, safety-oriented control architecture designed with reference to established mobile-robot safety standards (e.g. ISO 3691-4), integrated with plant-level fieldbus and SCADA/MES systems.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. CURRENT ENGINEERING WORK (Single featured/highlighted block) */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  CURRENT ENGINEERING WORK
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Current Engineering Work.
              </h2>
              <p className="mt-3 text-base text-slate-600 max-w-2xl font-light">
                We're not showing you a demo reel — here's what we're actually building right now.
              </p>
            </div>

            <Button
              variant="outline"
              size="md"
              href="#engineering"
              onClick={() => onNavigate('engineering')}
              className="mt-4 md:mt-0"
            >
              View Engineering Details
            </Button>
          </div>

          {/* Single Featured Highlighted Block */}
          <div className="bg-white border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image & Visualizer Column */}
            <div className="lg:col-span-5 relative bg-slate-900 min-h-[300px] lg:min-h-[420px] overflow-hidden">
              <img 
                src={featuredProject.imageUrl} 
                alt={featuredProject.title}
                className="w-full h-full object-cover opacity-85" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold uppercase tracking-wider">
                  STATUS: IN DEVELOPMENT
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest block mb-1">
                  CORE PLATFORM REFERENCE // PT-AMR-500
                </span>
                <span className="text-sm font-semibold block text-slate-200">
                  Full multi-shift mechanical, power & navigation validation
                </span>
              </div>
            </div>

            {/* Technical Detail Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-amber-600 font-bold uppercase tracking-wider">
                    ACTIVE PROJECT PIPELINE
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="font-mono text-xs text-slate-500 uppercase">
                    ID: {featuredProject.id.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {featuredProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed font-light">
                  {featuredProject.shortDescription}
                </p>

                {/* Subsystem spec points */}
                <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block text-[10px] uppercase">Payload Rating</span>
                    <span className="font-bold text-slate-900">500 kg nominal load</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block text-[10px] uppercase">Navigation</span>
                    <span className="font-bold text-slate-900">3D LiDAR SLAM + Obstacle Avoidance</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block text-[10px] uppercase">Battery Chemistry</span>
                    <span className="font-bold text-slate-900">LiFePO4 Continuous Multi-Shift</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block text-[10px] uppercase">Safety Standard</span>
                    <span className="font-bold text-slate-900">ISO 3691-4 Mobile Robot Ready</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('engineering')}
                  className="inline-flex items-center px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Explore Engineering Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </button>

                <a
                  href="mailto:solutions@propeltech.co.in"
                  className="inline-flex items-center px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Talk to an Engineer</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 7. LEADERSHIP SECTION */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                LEADERSHIP
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              The People Behind PropelTech.
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl font-light">
              A founder-led engineering company, backed by three decades of industrial procurement and vendor-development experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            
            {/* Card 1 (static, not clickable) */}
            <div className="bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
              <div>
                <div className="relative aspect-[4/3] sm:aspect-[1/1] md:aspect-[4/5] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src="/images/surender-s.jpg"
                    alt="Surender S"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/aistudio/surender_cd2b5644.jpeg';
                    }}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Surender S
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    Founder
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 (clickable) */}
            <div 
              role="button"
              tabIndex={0}
              aria-label="View biography for Selvanayagam Rajamoni, CEO & Company Advisor"
              onClick={() => setIsBioModalOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsBioModalOpen(true);
                }
              }}
              className="bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden cursor-pointer group hover:border-slate-900 hover:shadow-md transition-all text-left"
            >
              <div>
                <div className="relative aspect-[4/3] sm:aspect-[1/1] md:aspect-[4/5] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src="/images/selvanayagam-rajamoni.jpg"
                    alt="Selvanayagam Rajamoni"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/aistudio/Advisor_5b96bbb9.jpeg';
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors">
                    Selvanayagam Rajamoni
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    CEO & Company Advisor
                  </p>
                  <div className="mt-3">
                    <span className="inline-flex items-center text-xs font-mono font-bold tracking-wider text-amber-600 uppercase group-hover:text-amber-500 transition-colors">
                      VIEW PROFILE →
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* POPUP MODAL (Card 2 only) */}
      {isBioModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs animate-in fade-in"
          onClick={() => setIsBioModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="advisor-modal-title"
        >
          <div 
            className="bg-white border border-slate-200 shadow-2xl max-w-2xl w-full relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Bar */}
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-amber-500 rounded-full inline-block" />
                <span className="font-mono text-xs font-bold tracking-widest text-slate-300 uppercase">
                  PROPELTECH // LEADERSHIP PROFILE
                </span>
              </div>
              <button 
                onClick={() => setIsBioModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors rounded-xs"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              
              {/* Profile Card Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-slate-200">
                <img
                  src="/images/selvanayagam-rajamoni.jpg"
                  alt="Selvanayagam Rajamoni"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/aistudio/Advisor_5b96bbb9.jpeg';
                  }}
                  className="w-20 h-24 sm:w-24 sm:h-28 object-cover object-center border border-slate-300 shadow-xs shrink-0"
                />
                <div>
                  <h3 id="advisor-modal-title" className="text-2xl font-bold text-slate-900 tracking-tight">
                    Selvanayagam Rajamoni
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    CEO & Company Advisor
                  </p>
                </div>
              </div>

              {/* Bio Text */}
              <div className="text-sm sm:text-base text-slate-700 leading-relaxed font-light space-y-4">
                <p>
                  Selvanayagam Rajamoni brings over three decades of procurement, vendor development, and material-planning leadership from India's defense and public sector manufacturing base. He spent 33+ years at Hindustan Aeronautics Limited (HAL), rising to Deputy General Manager, where he headed Purchase, Vendor Development, Material Planning, and Lean Production. Earlier in his career, he worked at ISRO's Sriharikota facility and the National Aeronautical Laboratory, and served as a Small-Scale Industries Officer with Punjab National Bank, appraising MSME credit and guiding entrepreneurs through bank financing.
                </p>
                <p>
                  He holds deep, hands-on expertise in government e-tendering and vendor registration — including the GeM portal, Indian Railways' IREPS system, GST compliance, and MSME/Udyog Aadhar registration — built through both his PSU career and his post-retirement advisory work with manufacturing MSMEs. He holds a Diploma in Electrical Engineering and is an AMIE graduate in Electronics & Communication Engineering.
                </p>
                <p>
                  At PropelTech, Mr. Rajamoni advises on tendering strategy, vendor and government procurement processes, and compliance.
                </p>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
              <span className="font-mono text-[11px] text-slate-500">
                ESC or click outside to close
              </span>
              <button 
                onClick={() => setIsBioModalOpen(false)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. FINAL CONTACT / CTA */}
      <CTASection 
        headline="Have an Automation or AMR Challenge?"
        body="Whether you're planning autonomous material transport, evaluating an AMR/AGV vendor, or exploring aerial inspection systems, our engineering team is ready to walk through your technical requirements."
        onTalkToEngineer={() => onNavigate('contact')} 
      />
    </div>
  );
};
