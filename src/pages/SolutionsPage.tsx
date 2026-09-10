import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { SOLUTIONS_DATA } from '../data/solutions';
import { MATERIALS_COMPONENTS_DATA } from '../data/materials';
import { 
  Truck, 
  Cpu, 
  Plane, 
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

  useEffect(() => {
    const savedTab = sessionStorage.getItem('solutions_active_tab');
    if (savedTab) {
      setActiveTab(savedTab);
      sessionStorage.removeItem('solutions_active_tab');
      setTimeout(() => {
        const el = document.getElementById(savedTab === 'materials' ? 'materials-engineering' : `solution-${savedTab}`);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const filteredSolutions = activeTab === 'all' 
    ? SOLUTIONS_DATA 
    : SOLUTIONS_DATA.filter((s) => s.id === activeTab);

  const iconMap: Record<string, React.ReactNode> = {
    Truck: <Truck className="w-6 h-6 text-amber-600" />,
    Cpu: <Cpu className="w-6 h-6 text-amber-600" />,
    Plane: <Plane className="w-6 h-6 text-amber-600" />
  };

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="ENGINEERING SOLUTIONS"
        title="Industrial Problems."
        highlightedTitle="Engineered, Not Improvised."
        description="We design autonomous mobile robots, automation systems, and aerial platforms for the material handling and process problems that slow down manufacturing and logistics floors — engineered around how your plant actually operates, alongside precision rubber and polymer components for industrial and pharmaceutical applications."
        coordinates="SOL.CAT // 4 ENGINEERING AREAS"
        primaryCta={{
          label: "DISCUSS YOUR REQUIREMENTS",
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
              ALL SOLUTIONS (4)
            </button>
            <button
              onClick={() => setActiveTab('amr-agv')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                activeTab === 'amr-agv'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
              }`}
            >
              AMR & AGV SYSTEMS
            </button>
            <button
              onClick={() => setActiveTab('automation-integration')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                activeTab === 'automation-integration'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
              }`}
            >
              AUTOMATION & INTEGRATION
            </button>
            <button
              onClick={() => setActiveTab('aerial-uav')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                activeTab === 'aerial-uav'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
              }`}
            >
              AERIAL & UAV SYSTEMS
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                activeTab === 'materials'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
              }`}
            >
              MATERIALS & COMPONENT ENGINEERING
            </button>
          </div>

          {/* Solution Category Deep Dives (Shown for 'all' and individual robotics/automation tabs) */}
          {activeTab !== 'materials' && (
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
                        {sol.code || `SOL.0${index + 1} // ${sol.category.toUpperCase()}`}
                      </div>
                    </div>

                    {/* Right Column: Detailed Engineering Specifications */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-amber-50 border border-amber-200">
                            {iconMap[sol.iconName] || <Cpu className="w-6 h-6 text-amber-600" />}
                          </div>
                          <div>
                            <span className="font-mono text-xs text-amber-600 uppercase tracking-widest font-bold">
                              {sol.subtitle || sol.category}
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
                          <span>{sol.tag || 'ENGINEERING FOCUS'}</span>
                        </div>

                        <Button
                          variant="primary"
                          size="sm"
                          href="#contact"
                          onClick={() => onNavigate('contact')}
                        >
                          INQUIRE ABOUT {sol.title.toUpperCase()}
                        </Button>
                      </div>

                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 3. COMPACT FOCUS SECTORS BAND (Shown for 'all' view) */}
      {activeTab === 'all' && (
        <section id="focus-sectors" className="py-12 bg-[#F2F2EF] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                SECTOR APPLICATIONS
              </span>
              <span className="text-xs font-mono text-slate-400">//</span>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono">
                FOCUS SECTORS
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  Automotive & EV Manufacturing
                </h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                  Material transport and line-side logistics for assembly plants.
                </p>
              </div>

              <div className="bg-white p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  Warehousing & Intralogistics
                </h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                  Pallet, cart, and container movement across warehouse floors.
                </p>
              </div>

              <div className="bg-white p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  Manufacturing & Heavy Engineering
                </h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                  Heavy-component transport and process automation.
                </p>
              </div>

              <div className="bg-white p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  Defense & Surveillance
                </h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                  Aerial inspection and monitoring platforms.
                </p>
              </div>

              <div className="bg-white p-5 border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  Pharmaceuticals & Medical Devices
                </h4>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-light">
                  Precision elastomeric closures, stoppers, and polymer components.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. MATERIALS & COMPONENT ENGINEERING (Shown for 'all' and 'materials' views) */}
      {(activeTab === 'all' || activeTab === 'materials') && (
        <section id="materials-engineering" className="py-20 md:py-28 bg-[#F9F9F7] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-12 md:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                ESTABLISHED CAPABILITY // PRECISION MANUFACTURING
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Materials & Component Engineering
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-light">
              Alongside our autonomous systems work, PropelTech engineers and manufactures precision rubber, sealing, and polymer components for industrial, pharmaceutical, and material-handling applications — the same engineering discipline, applied to a different class of problem.
            </p>
          </div>

          {/* Six Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MATERIALS_COMPONENTS_DATA.map((item) => (
              <div
                key={item.id}
                id={`card-${item.id}`}
                className="bg-white border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between shadow-xs"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900 border-b border-slate-100">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = item.fallbackImageUrl;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-xs px-2.5 py-1 border border-slate-700">
                      <span className="font-mono text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                        {item.code}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>
                    
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed font-light">
                      {item.description}
                    </p>

                    {/* Product Range */}
                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <div className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 inline-block" />
                        <span>Product Range</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        {item.productRangeRaw}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-1 font-mono text-xs text-amber-600 hover:text-amber-700 font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>INQUIRE SPECS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
      )}

      {/* 4. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
