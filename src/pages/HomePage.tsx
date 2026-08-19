import React from 'react';
import { Page, ProjectItem } from '../types';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { StatusBadge } from '../components/StatusBadge';
import { CADVisualizer } from '../components/CADVisualizer';
import { CTASection } from '../components/CTASection';
import { SOLUTIONS_DATA } from '../data/solutions';
import { INDUSTRIES_DATA } from '../data/industries';
import { PROJECTS_DATA } from '../data/projects';
import { 
  ArrowRight, 
  ArrowUpCircle, 
  Boxes, 
  Bot, 
  Cpu, 
  Wrench, 
  Activity, 
  CheckCircle2, 
  ChevronRight,
  ShieldAlert,
  Layers
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: Page) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProject
}) => {
  const previewProjects = PROJECTS_DATA.slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#F9F9F7] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-200">
        {/* Blueprint background grid */}
        <div className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Headline & Messaging */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-amber-600"></span>
                <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase font-mono">
                  PROPELTECH // ADVANCED INDUSTRIAL SYSTEMS
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.06]">
                Engineering the Future of <span className="text-amber-600">Industrial Lifting.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl font-light">
                Intelligent lifting, automation and robotic solutions engineered for the demands of modern industry.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  id="hero-explore-solutions-btn"
                  variant="primary"
                  size="lg"
                  href="#solutions"
                  onClick={() => onNavigate('solutions')}
                >
                  Explore Solutions
                </Button>

                <Button
                  id="hero-talk-to-engineer-btn"
                  variant="outline"
                  size="lg"
                  href="#contact"
                  onClick={() => onNavigate('contact')}
                >
                  Talk to an Engineer
                </Button>
              </div>

              {/* Quick specs / technical callouts */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-widest">FOCUS AREA</span>
                  <span className="font-bold text-slate-900">High-Load Kinematics</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-widest">CONTROL ARCH</span>
                  <span className="font-bold text-slate-900">Deterministic Loop</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-widest">SAFETY LOGIC</span>
                  <span className="font-bold text-slate-900">Hardware Fail-Safe</span>
                </div>
              </div>
            </div>

            {/* Right Interactive CAD / Kinematics Visualizer */}
            <div className="lg:col-span-6">
              <div className="relative">
                {/* CAD Visualizer Container */}
                <CADVisualizer />
                
                {/* Corner crosshairs */}
                <div className="absolute -top-2 -left-2 text-xs font-mono text-slate-400 select-none">+</div>
                <div className="absolute -top-2 -right-2 text-xs font-mono text-slate-400 select-none">+</div>
                <div className="absolute -bottom-2 -left-2 text-xs font-mono text-slate-400 select-none">+</div>
                <div className="absolute -bottom-2 -right-2 text-xs font-mono text-slate-400 select-none">+</div>
              </div>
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
              Built to Move What Matters.
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed font-light">
              PropelTech develops industrial lifting, material handling and automation solutions designed to improve how demanding industrial tasks are performed.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES (LIFT, MOVE, AUTOMATE) */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="CORE PILLARS"
            title="Engineered Core Capabilities"
            description="Our technological focus is centered around three fundamental manufacturing imperatives: controlled lifting, safe material transit, and intelligent robotic automation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Capability 1: LIFT */}
            <div className="p-8 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <ArrowUpCircle className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  01 // CAPABILITY
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  LIFT
                </h3>
                <p className="mt-1 font-semibold text-sm text-slate-900">
                  Industrial lifting and positioning.
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                  Rigid multi-axis lifting structures, load-sensing counterbalance systems, and precision vertical positioning for high-mass industrial components.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>Explore Lifting Solutions</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Capability 2: MOVE */}
            <div className="p-8 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Boxes className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  02 // CAPABILITY
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  MOVE
                </h3>
                <p className="mt-1 font-semibold text-sm text-slate-900">
                  Material handling and transfer.
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                  Engineered transfer mechanisms, intelligent shuttles, and continuous intralogistics systems designed to eliminate transit bottlenecks.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>Explore Handling Systems</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

            {/* Capability 3: AUTOMATE */}
            <div className="p-8 bg-white border border-slate-200 hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs">
              <div>
                <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                  03 // CAPABILITY
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  AUTOMATE
                </h3>
                <p className="mt-1 font-semibold text-sm text-slate-900">
                  Robotics and intelligent automation.
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                  Collaborative load offloading, sensor-guided trajectory solvers, and closed-loop process automation for repetitive manufacturing tasks.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onNavigate('solutions')}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600 transition-colors"
                >
                  <span>Explore Automation</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES PREVIEW */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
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
                Targeting demanding industrial sectors where precision kinematics, safety, and continuous duty cycles are paramount.
              </p>
            </div>

            <Button
              variant="outline"
              size="md"
              href="#industries"
              onClick={() => onNavigate('industries')}
              className="mt-4 md:mt-0"
            >
              View All Industries
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_DATA.map((ind) => (
              <div 
                key={ind.id}
                onClick={() => onNavigate('industries')}
                className="group bg-white border border-slate-200 overflow-hidden hover:border-slate-900 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-40 w-full overflow-hidden bg-slate-900">
                    <img 
                      src={ind.imageUrl} 
                      alt={ind.name}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500" 
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3 font-light">
                      {ind.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <div className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-900 group-hover:text-amber-600">
                    <span>Explore Applications</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY PREVIEW */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  ARCHITECTURE & R&D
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
              
              <div className="p-6 bg-white border border-slate-200">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Wrench className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Mechanical Engineering</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  High-yield structural frameworks, zero-backlash harmonic drives, and low-friction linear guides designed via dynamic FEA.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-200">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Bot className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Robotics & Kinematics</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  Multi-axis articulated arm kinematics, real-time inverse kinematic solvers, and zero-gravity human guidance modes.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-200">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Cpu className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Industrial Automation</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  Deterministic EtherCAT/PROFINET control, distributed I/O, and seamless SCADA/MES plant architecture integration.
                </p>
              </div>

              <div className="p-6 bg-white border border-slate-200">
                <div className="flex items-center gap-2.5 mb-2 text-slate-900">
                  <Activity className="w-5 h-5 text-amber-600" />
                  <h3 className="font-bold text-sm">Intelligent Control</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-light">
                  High-frequency closed-loop disturbance rejection, dynamic COG calculation, and continuous mechanical health telemetry.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. PROJECTS IN PROGRESS PREVIEW */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  R&D PIPELINE
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Engineering in Progress.
              </h2>
              <p className="mt-3 text-base text-slate-600 max-w-2xl font-light">
                PropelTech is actively developing a portfolio of intelligent lifting, automation, and material-handling platforms.
              </p>
            </div>

            <Button
              variant="outline"
              size="md"
              href="#projects"
              onClick={() => onNavigate('projects')}
              className="mt-4 md:mt-0"
            >
              View All Projects
            </Button>
          </div>

          {/* Development state transparency notice */}
          <div className="mb-8 p-4 bg-white border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 font-bold">Development & Concept Status:</strong> The initiatives below represent active engineering R&D and laboratory prototypes under continuous validation.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {previewProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white border border-slate-200 overflow-hidden hover:border-slate-900 transition-all duration-300 flex flex-col justify-between group shadow-xs"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img 
                      src={proj.imageUrl} 
                      alt={proj.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500" 
                    />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={proj.status} size="sm" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {proj.title}
                    </h3>
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-3 font-light">
                      {proj.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectProject(proj)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-slate-100 hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-900 text-xs font-bold tracking-widest uppercase transition-all duration-200"
                  >
                    <span>Inspect Engineering Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
