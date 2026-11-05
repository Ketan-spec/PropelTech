import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { 
  ShieldCheck, 
  Target, 
  Compass, 
  Zap, 
  Maximize2, 
  Info,
  X,
  FileText,
  ChevronRight
} from 'lucide-react';
import { Button } from '../components/Button';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [selectedBio, setSelectedBio] = useState<'rajamoni' | null>(null);

  // Lock body scroll and listen for Escape key when bio modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedBio(null);
      }
    };
    if (selectedBio) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedBio]);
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

      {/* 3. LEADERSHIP & ADVISORY */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                LEADERSHIP & ADVISORY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
              Leadership
            </h2>
            <p className="mt-3 text-base text-slate-600 font-light">
              Bridging modern mechatronic engineering with decades of defense and public-sector manufacturing governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            
            {/* Profile 1 — static card, no expansion */}
            <div className="bg-[#F9F9F7] border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden">
              <div>
                <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src="/assets/aistudio/surender_cd2b5644.jpeg"
                    alt="Surender S - Founder"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 border border-slate-700/50">
                    FOUNDER
                  </div>
                </div>
                
                <div className="p-6 sm:p-8">
                  <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                    FOUNDING LEADERSHIP
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Surender S
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    Founder
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-0">
                <div className="pt-4 border-t border-slate-200/80 font-mono text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  PROPELTECH // EXECUTIVE
                </div>
              </div>
            </div>

            {/* Profile 2 — clickable, opens a bio card/modal on click */}
            <div 
              role="button"
              tabIndex={0}
              aria-label="View biography for Selvanayagam Rajamoni, CEO & Company Advisor"
              onClick={() => setSelectedBio('rajamoni')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedBio('rajamoni');
                }
              }}
              className="bg-[#F9F9F7] border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden cursor-pointer group hover:border-amber-600/70 hover:shadow-md transition-all text-left"
            >
              <div>
                <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src="/assets/aistudio/Advisor_5b96bbb9.jpeg"
                    alt="Selvanayagam Rajamoni - CEO & Company Advisor"
                    className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-amber-600 text-white font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 shadow-xs">
                    ADVISOR
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-900/85 backdrop-blur-xs text-white font-mono text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 flex items-center gap-1.5 border border-slate-700/60 group-hover:bg-amber-600 group-hover:border-amber-500 transition-colors">
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Bio</span>
                  </div>
                </div>
                
                <div className="p-6 sm:p-8">
                  <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1 flex items-center justify-between">
                    <span>STRATEGIC ADVISOR</span>
                    <span className="text-[10px] font-normal lowercase tracking-normal text-slate-400 group-hover:text-amber-600 transition-colors">click to expand</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors flex items-center justify-between">
                    <span>Selvanayagam Rajamoni</span>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                    CEO & Company Advisor
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-0">
                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between font-mono text-[10px] text-amber-600 font-bold uppercase tracking-wider">
                  <span>EX-HAL DGM // 33+ YRS DEFENSE PSU</span>
                  <span className="text-slate-400 font-normal">EXPAND BIO ↗</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ADVISOR BIO MODAL */}
      {selectedBio === 'rajamoni' && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs animate-in fade-in"
          onClick={() => setSelectedBio(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="advisor-bio-title"
        >
          <div 
            className="bg-white border border-slate-200 shadow-2xl max-w-2xl w-full relative max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-amber-500 rounded-full inline-block" />
                <span className="font-mono text-xs font-bold tracking-widest text-slate-300 uppercase">
                  PROPELTECH // EXECUTIVE BIOGRAPHY
                </span>
              </div>
              <button 
                onClick={() => setSelectedBio(null)}
                className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors rounded-xs"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              
              {/* Profile Card Summary Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-slate-200">
                <img
                  src="/assets/aistudio/Advisor_5b96bbb9.jpeg"
                  alt="Selvanayagam Rajamoni"
                  className="w-20 h-24 sm:w-24 sm:h-28 object-cover object-top border border-slate-300 shadow-xs shrink-0"
                />
                <div>
                  <div className="font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-1">
                    ADVISORY LEADERSHIP
                  </div>
                  <h3 id="advisor-bio-title" className="text-2xl font-bold text-slate-900 tracking-tight">
                    Selvanayagam Rajamoni
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mt-0.5">
                    CEO & Company Advisor
                  </p>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    Ex-Deputy General Manager, Hindustan Aeronautics Limited (HAL)
                  </p>
                </div>
              </div>

              {/* Bio Narrative */}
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

              {/* Core Advisory Competencies Grid */}
              <div className="pt-4 border-t border-slate-200">
                <div className="font-mono text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                  Key Advisory & Domain Focus
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> Defense & PSU SCM
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> GeM & IREPS Tenders
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> Lean Production
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> Vendor Ecosystems
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> MSME Financing & Reg.
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 text-slate-800">
                    <span className="text-amber-600 font-bold mr-1.5">›</span> Statutory Compliance
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-500">
                ESC or click outside to close
              </span>
              <button 
                onClick={() => setSelectedBio(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close Biography
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. ENGINEERING PRINCIPLES (5 PRINCIPLES) */}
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
