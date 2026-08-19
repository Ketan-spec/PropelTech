import React, { useState } from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { SOLUTIONS_DATA } from '../data/solutions';
import { 
  ArrowUpCircle, 
  Boxes, 
  Bot, 
  Cpu, 
  CheckCircle2, 
  Sliders, 
  Layers, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../components/Button';

interface SolutionsPageProps {
  onNavigate: (page: Page) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredSolutions = activeTab === 'all' 
    ? SOLUTIONS_DATA 
    : SOLUTIONS_DATA.filter((s) => s.id === activeTab);

  const iconMap: Record<string, React.ReactNode> = {
    ArrowUpCircle: <ArrowUpCircle className="w-6 h-6 text-amber-600" />,
    Boxes: <Boxes className="w-6 h-6 text-amber-600" />,
    Bot: <Bot className="w-6 h-6 text-amber-600" />,
    Cpu: <Cpu className="w-6 h-6 text-amber-600" />
  };

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="ENGINEERING SOLUTIONS"
        title="Industrial Challenges."
        highlightedTitle="Engineered Solutions."
        description="PropelTech engineers modular lifting, material handling, robotic assistance, and custom mechatronic automation systems tailored to demanding manufacturing environments."
        coordinates="SOL.CAT // 4 ARCHITECTURES"
        primaryCta={{
          label: "Discuss Your Requirements",
          href: "#contact",
          onClick: () => onNavigate('contact')
        }}
      />

      {/* 2. SOLUTION CATEGORIES TABS & LIST */}
      <section className="py-16 md:py-24 bg-[#F9F9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          {/* Filter / Quick Navigation Bar */}
          <div className="mb-12 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest mr-2 font-bold">
              FILTER:
            </span>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
              }`}
            >
              All Solutions ({SOLUTIONS_DATA.length})
            </button>
            {SOLUTIONS_DATA.map((sol) => (
              <button
                key={sol.id}
                onClick={() => setActiveTab(sol.id)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                  activeTab === sol.id
                    ? 'bg-amber-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                }`}
              >
                {sol.title}
              </button>
            ))}
          </div>

          {/* Solution Category Deep Dives */}
          <div className="space-y-16">
            {filteredSolutions.map((sol, index) => (
              <div 
                key={sol.id}
                id={`solution-${sol.id}`}
                className="bg-white border border-slate-200 overflow-hidden shadow-xs hover:border-slate-400 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Left Column: Visual Banner */}
                  <div className="lg:col-span-5 relative bg-slate-900 min-h-[300px] lg:min-h-full">
                    <img 
                      src={sol.imageUrl} 
                      alt={sol.title} 
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90 lg:hidden" />
                    <div className="absolute top-4 left-4 font-mono text-xs text-white bg-slate-900/90 px-3 py-1 border border-slate-700">
                      SOL.0{index + 1} // {sol.category.toUpperCase()}
                    </div>
                  </div>

                  {/* Right Column: Detailed Engineering Specifications */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-amber-50 border border-amber-200">
                          {iconMap[sol.iconName]}
                        </div>
                        <div>
                          <span className="font-mono text-xs text-amber-600 uppercase tracking-widest font-bold">
                            {sol.category}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                            {sol.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-base text-slate-600 leading-relaxed mt-4 font-light">
                        {sol.fullDescription}
                      </p>

                      {/* Capabilities & Considerations Grid */}
                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                        
                        {/* Potential Applications */}
                        <div>
                          <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-amber-600" />
                            <span>Potential Applications</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-600">
                            {sol.potentialApplications.map((app, aIdx) => (
                              <li key={aIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{app}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Engineering Considerations */}
                        <div>
                          <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <Sliders className="w-3.5 h-3.5 text-amber-600" />
                            <span>Engineering Considerations</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-600">
                            {sol.engineeringConsiderations.map((cons, cIdx) => (
                              <li key={cIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5" />
                                <span>{cons}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                        <ShieldCheck className="w-4 h-4 text-amber-600" />
                        <span>CUSTOMIZABLE INDUSTRIAL MECHATRONICS</span>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        href="#contact"
                        onClick={() => onNavigate('contact')}
                      >
                        Inquire About {sol.title}
                      </Button>
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
