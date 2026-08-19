import React from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { INDUSTRIES_DATA } from '../data/industries';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  ArrowRight,
  ShieldCheck,
  Factory
} from 'lucide-react';
import { Button } from '../components/Button';

interface IndustriesPageProps {
  onNavigate: (page: Page) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="SECTOR APPLICATIONS"
        title="Solutions for the Industries"
        highlightedTitle="That Move the World."
        description="Engineered lifting, robotics, and material handling systems tailored to the operational realities of automotive plants, precision machine shops, heavy engineering yards, and high-velocity distribution centers."
        coordinates="IND.MATRIX // 4 FOCUS SECTORS"
        primaryCta={{
          label: "Discuss Your Sector Needs",
          href: "#contact",
          onClick: () => onNavigate('contact')
        }}
      />

      {/* 2. TRANSPARENCY NOTICE */}
      <div className="bg-[#F2F2EF] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong className="text-slate-900 font-bold">Application Disclosure:</strong> The use cases and technical configurations detailed below represent targeted engineering applications and potential integration pathways designed for modern industrial manufacturing.
            </span>
          </div>
        </div>
      </div>

      {/* 3. INDUSTRY SECTOR BREAKDOWNS */}
      <section className="py-16 md:py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-20">
          
          {INDUSTRIES_DATA.map((ind, index) => (
            <div 
              key={ind.id}
              id={`industry-${ind.id}`}
              className="border-b border-slate-200 pb-20 last:border-b-0 last:pb-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Left Column: Visual and Header */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="relative overflow-hidden bg-slate-900 border border-slate-200 h-64 sm:h-80">
                    <img 
                      src={ind.imageUrl} 
                      alt={ind.name}
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute top-3 left-3 font-mono text-xs text-white bg-slate-900/90 px-3 py-1 border border-slate-700">
                      SECTOR 0{index + 1}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-amber-600 uppercase font-bold tracking-widest">
                      <Factory className="w-3.5 h-3.5" />
                      <span>{ind.name}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                      {ind.name}
                    </h2>
                    <p className="text-sm font-semibold text-slate-900 mt-1">
                      {ind.tagline}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                      {ind.description}
                    </p>
                  </div>
                </div>

                {/* Right Column: Applications, Challenges & Technologies */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Potential Applications */}
                  <div className="p-6 bg-white border border-slate-200">
                    <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Potential Industrial Applications</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ind.potentialApplications.map((app, aIdx) => (
                        <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                          <span className="font-medium">{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Challenges Addressed */}
                  <div className="p-6 bg-white border border-slate-200">
                    <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <span>Key Operational Challenges Solved</span>
                    </h3>
                    <ul className="space-y-2 text-xs text-slate-600 font-light">
                      {ind.operationalChallenges.map((ch, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant Technologies */}
                  <div className="p-5 bg-white border border-slate-200">
                    <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-amber-600" />
                      <span>Relevant PropelTech Technology Modules</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {ind.relevantTechnologies.map((tech, tIdx) => (
                        <span 
                          key={tIdx}
                          className="px-3 py-1 bg-slate-100 text-slate-900 font-mono text-xs font-semibold border border-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Contact Button */}
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      href="#contact"
                      onClick={() => onNavigate('contact')}
                    >
                      Discuss {ind.name} Engineering Integration
                    </Button>
                  </div>

                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* 4. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
