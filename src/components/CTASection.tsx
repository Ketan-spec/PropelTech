import React from 'react';
import { Button } from './Button';
import { ArrowRight, MessageSquareCode } from 'lucide-react';

interface CTASectionProps {
  onTalkToEngineer?: () => void;
  id?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onTalkToEngineer,
  id = 'global-cta-section'
}) => {
  return (
    <section id={id} className="relative bg-[#0F172A] text-white py-16 sm:py-20 lg:py-24 overflow-hidden border-t border-slate-800">
      {/* Subtle blueprint grid overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #FFFFFF 1px, transparent 1px),
            linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-amber-500"></span>
            <span className="text-xs font-bold tracking-[0.2em] text-amber-500 uppercase font-mono">
              ENGINEERING INTAKE // DIRECT INQUIRY
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
            Have an Industrial Challenge?
          </h2>

          <p className="mt-4 text-xl text-slate-300 font-light">
            Let's engineer the solution.
          </p>

          <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-2xl font-light">
            Whether you are planning a high-cadence assembly line, investigating ergonomic heavy-load positioning, or exploring custom mechatronic automation, our engineering team is ready to analyze your technical requirements.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
            <Button
              id="cta-talk-to-engineer-btn"
              variant="accent"
              size="lg"
              href="#contact"
              onClick={onTalkToEngineer}
            >
              Talk to an Engineer
            </Button>

            <Button
              id="cta-explore-solutions-btn"
              variant="outline"
              size="lg"
              href="#solutions"
              className="bg-transparent text-white border-slate-600 hover:bg-white hover:text-slate-900"
            >
              Review Solutions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
