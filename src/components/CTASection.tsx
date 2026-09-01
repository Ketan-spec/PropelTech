import React from 'react';
import { Button } from './Button';
import { ArrowRight, MessageSquareCode } from 'lucide-react';

interface CTASectionProps {
  onTalkToEngineer?: () => void;
  id?: string;
  headline?: string;
  subheadline?: string;
  body?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onTalkToEngineer,
  id = 'global-cta-section',
  headline = 'Have an Industrial Challenge?',
  subheadline = "Let's engineer the solution.",
  body = "Whether you are planning autonomous material transport, evaluating an AMR/AGV vendor, or exploring aerial inspection systems, our engineering team is ready to analyze your technical requirements."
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
            {headline}
          </h2>

          {subheadline && (
            <p className="mt-4 text-xl text-slate-300 font-light">
              {subheadline}
            </p>
          )}

          <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-2xl font-light">
            {body}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
            <a
              id="cta-talk-to-engineer-btn"
              href="mailto:solutions@propeltech.co.in"
              className="inline-flex items-center justify-center px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              TALK TO AN ENGINEER
            </a>

            <Button
              id="cta-explore-solutions-btn"
              variant="outline"
              size="lg"
              href="#solutions"
              onClick={onTalkToEngineer}
              className="bg-transparent text-white border-slate-600 hover:bg-white hover:text-slate-900"
            >
              Technical Inquiry Form
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
