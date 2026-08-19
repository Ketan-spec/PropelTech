import React, { useState } from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { TECHNOLOGY_PILLARS, SAFETY_PRINCIPLES } from '../data/technology';
import { 
  Wrench, 
  Bot, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Sliders, 
  ArrowRight,
  GitFork,
  Radio
} from 'lucide-react';
import { Button } from '../components/Button';

interface TechnologyPageProps {
  onNavigate: (page: Page) => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({ onNavigate }) => {
  const [selectedPillar, setSelectedPillar] = useState<string>('mechanical-engineering');
  const [interactiveLoopStep, setInteractiveLoopStep] = useState<number>(0);

  const activePillarData = TECHNOLOGY_PILLARS.find((p) => p.id === selectedPillar) || TECHNOLOGY_PILLARS[0];

  const iconMap: Record<string, React.ReactNode> = {
    Wrench: <Wrench className="w-5 h-5 text-amber-600" />,
    Bot: <Bot className="w-5 h-5 text-amber-600" />,
    Cpu: <Cpu className="w-5 h-5 text-amber-600" />,
    Activity: <Activity className="w-5 h-5 text-amber-600" />
  };

  const controlLoopSteps = [
    {
      step: '01. SENSORY INTAKE',
      title: '6-Axis Load & Position Encoding',
      detail: 'Joint optical resolvers and wrist force-torque sensors sample structural strain and kinematic coordinates at 1kHz.'
    },
    {
      step: '02. REAL-TIME SOLVER',
      title: 'Inverse Kinematics & COG Estimation',
      detail: 'Deterministic motion core calculates instantaneous payload center-of-gravity and dynamic inertia matrices.'
    },
    {
      step: '03. SERVO TRAJECTORY',
      title: 'Closed-Loop Torque Profiling',
      detail: 'Generates jerk-limited S-curve acceleration commands sent over EtherCAT fieldbus to cycloidal servo drives.'
    },
    {
      step: '04. FAIL-SAFE INTERLOCK',
      title: 'Continuous Safety Validation',
      detail: 'Dual-channel hardware monitors track velocity boundaries and trigger spring-applied mechanical brakes on anomaly.'
    }
  ];

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="TECHNICAL ARCHITECTURE"
        title="Engineering Behind"
        highlightedTitle="Every Solution."
        description="A rigorous fusion of high-stiffness structural mechanics, precision multi-axis robotics, real-time deterministic industrial automation, and closed-loop intelligent control."
        coordinates="TECH.SPEC // 4 CORE DISCIPLINES"
        primaryCta={{
          label: "Consult an Automation Engineer",
          href: "#contact",
          onClick: () => onNavigate('contact')
        }}
      />

      {/* 2. INTERACTIVE CLOSED-LOOP CONTROL ARCHITECTURE VIEWER */}
      <section className="py-16 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-500 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-500 uppercase">
                DETERMINISTIC CONTROL LOOP // 1000 HZ EXECUTION
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              PropelTech Closed-Loop Motion Pipeline
            </h2>
            <p className="text-sm text-slate-400 mt-2 font-light">
              Click through each phase of our low-latency feedback architecture governing safe, oscillation-free heavy load movement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {controlLoopSteps.map((s, idx) => {
              const isSelected = interactiveLoopStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setInteractiveLoopStep(idx)}
                  className={`p-6 border cursor-pointer transition-all duration-200 ${
                    isSelected 
                      ? 'bg-slate-900 border-amber-500 shadow-md' 
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs mb-3">
                    <span className={isSelected ? 'text-amber-400 font-bold' : 'text-slate-500'}>
                      {s.step}
                    </span>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />}
                  </div>
                  <h3 className="font-bold text-sm text-white">{s.title}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed font-light">
                    {s.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FOUR ENGINEERING PILLARS (DEEP DIVE EXPLORER) */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                DISCIPLINE MATRIX
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
              Core Engineering Disciplines
            </h2>
            <p className="mt-3 text-base text-slate-600 font-light">
              Explore our four foundational engineering pillars that power every lifting, handling, and robotic system.
            </p>
          </div>

          {/* Pillar Navigation Selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {TECHNOLOGY_PILLARS.map((pillar) => {
              const isSelected = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setSelectedPillar(pillar.id)}
                  className={`p-5 text-left border transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={isSelected ? 'text-amber-400' : 'text-amber-600'}>
                      {iconMap[pillar.iconName]}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-75 font-bold">
                      PILLAR
                    </span>
                  </div>
                  <div className="font-bold text-sm sm:text-base">
                    {pillar.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Detailed Subsystems & Principles */}
          <div className="bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
              <div>
                <span className="font-mono text-xs text-amber-600 uppercase font-bold tracking-widest">
                  {activePillarData.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                  {activePillarData.name}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-600 bg-slate-100 px-3 py-1.5 border border-slate-300 font-semibold">
                SPEC: {activePillarData.id.toUpperCase()}
              </span>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-3xl mb-8 font-light">
              {activePillarData.description}
            </p>

            {/* Subsystems Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activePillarData.subsystems.map((sub, sIdx) => (
                <div key={sIdx} className="p-6 bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 font-mono text-xs text-amber-600 font-bold uppercase tracking-widest mb-2">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{sub.name}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {sub.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Engineering Principles */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-600" />
                <span>Engineered Design Validation Principles</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activePillarData.engineeringPrinciples.map((pr, pIdx) => (
                  <div key={pIdx} className="p-4 bg-white border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pr}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. SAFETY AS AN ENGINEERING PRINCIPLE */}
      <section className="py-16 md:py-24 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                SAFETY FIRST PRINCIPLE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-1">
              Safety as a First-Class Engineering Principle
            </h2>
            <p className="mt-3 text-base text-slate-600 font-light">
              In high-tonnage lifting and high-speed robotic manipulation, safety is not an afterthought add-on. It is structurally designed into every mechanical joint, circuit trace, and motion solver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAFETY_PRINCIPLES.map((sp, idx) => (
              <div key={idx} className="p-6 bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2">
                    {sp.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {sp.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 font-mono text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                  SAFETY FACTOR: INTEGRATED
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
