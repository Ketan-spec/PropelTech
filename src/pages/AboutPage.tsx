import React from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { 
  ShieldCheck, 
  Target, 
  Compass, 
  Zap, 
  Maximize2, 
  Cpu, 
  Building2, 
  Users, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Button } from '../components/Button';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const principles = [
    {
      title: 'Safety',
      tagline: 'Fundamental Design Priority',
      description: 'Zero compromise on operator protection. Every lifting linkage and robotic joint integrates redundant mechanical holding brakes, dual-channel interlocks, and dynamic envelope containment.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />
    },
    {
      title: 'Precision',
      tagline: 'Sub-Millimeter Kinematics',
      description: 'Engineering rigid mechanical structures and low-backlash cycloidal drives that achieve deterministic, repeatable micro-positioning even under maximum rated payload dynamics.',
      icon: <Target className="w-6 h-6 text-amber-600" />
    },
    {
      title: 'Reliability',
      tagline: 'Continuous Industrial Duty',
      description: 'Designing for the harsh realities of manufacturing floors—abrasive dust, continuous 24/7 duty cycles, thermal expansion, and rugged electrical noise immunity.',
      icon: <Compass className="w-6 h-6 text-slate-800" />
    },
    {
      title: 'Innovation',
      tagline: 'Mechatronic & Sensor Intelligence',
      description: 'Fusing advanced multi-axis force-torque sensing, closed-loop state estimation, and modern fieldbus architecture with robust structural steel engineering.',
      icon: <Zap className="w-6 h-6 text-amber-600" />
    },
    {
      title: 'Scalability',
      tagline: 'Modular Machine Architecture',
      description: 'Developing standardized mechanical and electrical sub-assemblies that scale across varied plant footprints and line integration requirements without starting from scratch.',
      icon: <Maximize2 className="w-6 h-6 text-slate-800" />
    }
  ];

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="COMPANY OVERVIEW"
        title="Engineering What Industry"
        highlightedTitle="Needs Next."
        description="PropelTech is an emerging industrial technology company focused on lifting, material handling, robotics and automation."
        coordinates="PROPELTECH // CORE VALUES"
        primaryCta={{
          label: "Connect With Our Engineers",
          href: "#contact",
          onClick: () => onNavigate('contact')
        }}
      />

      {/* 2. WHO WE ARE & MISSION / VISION */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Who We Are */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  WHO WE ARE
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                An Emerging Industrial Engineering Force.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed font-light">
                PropelTech was founded on a simple realization: while factory data and software have advanced exponentially, physical material lifting and heavy load positioning remain dangerous, ergonomically demanding, and prone to mechanical bottlenecks.
              </p>
              <p className="text-base text-slate-600 leading-relaxed font-light">
                We are engineering intelligent mechatronic platforms that bridge the gap between heavy structural load-bearing mechanics and responsive, sensor-driven robotic control.
              </p>

              {/* Emerging Company Status Box */}
              <div className="p-5 bg-white border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 font-bold">Corporate Status Notice:</strong> PropelTech is in active technology development. We prioritize transparent engineering over artificial corporate claims, building authentic capability one validated prototype at a time.
                </div>
              </div>
            </div>

            {/* Right Column: Mission & Vision */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Mission Card */}
              <div className="p-8 bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                    OUR MISSION
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  To engineer intelligent lifting and automation solutions that eliminate physical strain and unlock manufacturing velocity.
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                  We empower industrial operators with assistive robotics, fail-safe load controls, and intuitive zero-gravity positioning that make heavy industrial operations safer, more consistent, and more productive.
                </p>
              </div>

              {/* Vision Card */}
              <div className="p-8 bg-white border border-slate-200 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                    OUR VISION
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  To become the gold standard in intelligent industrial lifting and material handling mechatronics.
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                  We envision modern factory floors where heavy components move seamlessly and safely through collaborative robotic kinematics and closed-loop control.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. ENGINEERING PRINCIPLES (5 PRINCIPLES) */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                FOUNDATIONAL VALUES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
              Engineering Principles
            </h2>
            <p className="mt-3 text-base text-slate-600 font-light">
              Five core engineering standards guide every calculation, component selection, and structural blueprint we produce.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((pr, idx) => (
              <div 
                key={idx}
                className="p-8 bg-white border border-slate-200 shadow-xs hover:border-slate-900 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-slate-50 border border-slate-200 w-fit mb-6">
                    {pr.icon}
                  </div>
                  <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                    PRINCIPLE 0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {pr.title}
                  </h3>
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-0.5">
                    {pr.tagline}
                  </p>
                  <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {pr.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 font-mono text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  VERIFIED AT DESIGN REVIEW
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. COMPANY PLACEHOLDERS / ROADMAP NOTICE */}
      <section className="py-16 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="p-8 bg-white border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-2">
                  <Building2 className="w-4 h-4" />
                  <span>CORPORATE DEVELOPMENT REGISTRY</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Awaiting Official Company Information
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed font-light">
                  As PropelTech reaches formal commercialization milestones, official executive biographies, global facility addresses, and accredited validation data will be published here.
                </p>
              </div>

              <div className="space-y-3 font-mono text-xs text-slate-600">
                <div className="p-4 bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-widest">EXECUTIVE TEAM</span>
                  <span className="text-slate-900 font-semibold">[Engineering leadership profiles — awaiting official release]</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-widest">R&D FACILITY</span>
                  <span className="text-slate-900 font-semibold">[Headquarters & prototype lab location — to be announced]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
