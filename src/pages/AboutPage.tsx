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
      description: 'Every system we design — whether a mobile robot working alongside people or a pharmaceutical-grade seal — is engineered with safety as a starting constraint, not an afterthought.',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />
    },
    {
      title: 'Precision',
      tagline: 'Material & Mechanical Accuracy',
      description: "From load-bearing mechanical structures to material formulation and tolerance, precision is what separates a component that works from one that's merely close.",
      icon: <Target className="w-6 h-6 text-amber-600" />
    },
    {
      title: 'Reliability',
      tagline: 'Built for Real Operating Conditions',
      description: "Designed for the real conditions of a working plant floor — dust, continuous duty cycles, everyday wear — whether that's a robot's drivetrain or a rubber seal's service life.",
      icon: <Compass className="w-6 h-6 text-slate-800" />
    },
    {
      title: 'Innovation',
      tagline: 'Across Mechanical, Electronic & Material Engineering',
      description: 'We apply the same rigor across disciplines — sensor-driven robotics, control systems, and polymer and elastomer science — rather than treating them as separate worlds.',
      icon: <Zap className="w-6 h-6 text-amber-600" />
    },
    {
      title: 'Scalability',
      tagline: 'From Prototype to Production',
      description: "Standardized design and manufacturing approaches that scale — whether that's a robotic platform moving from concept to fleet, or a component moving from prototype to production volume.",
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
                  PRINCIPLE
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
