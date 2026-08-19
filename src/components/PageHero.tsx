import React from 'react';
import { Button } from './Button';
import { ArrowRight, ChevronRight } from 'lucide-react';

interface PageHeroProps {
  category?: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  primaryCta?: { label: string; href: string; onClick?: () => void };
  secondaryCta?: { label: string; href: string; onClick?: () => void };
  badge?: string;
  coordinates?: string;
  id?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  category,
  title,
  highlightedTitle,
  description,
  primaryCta,
  secondaryCta,
  badge,
  coordinates = 'SYS.REF // 2026-PT-REV1',
  id
}) => {
  return (
    <div id={id} className="relative bg-[#F9F9F7] border-b border-slate-200 pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background subtle blueprint tech pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-40 pointer-events-none" />
      
      {/* Technical corner coordinate pins */}
      <div className="absolute top-20 right-6 hidden md:flex items-center gap-3 font-mono text-[11px] text-slate-400 tracking-widest uppercase">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-600" />
        <span>{coordinates}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl">
          {/* Breadcrumb / Category indicator with amber line marker */}
          {category && (
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-amber-600"></span>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase font-mono">
                {category}
              </span>
              {badge && (
                <span className="ml-2 px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-amber-100 text-amber-800 border border-amber-300">
                  {badge}
                </span>
              )}
            </div>
          )}

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.05]">
            {title} {highlightedTitle && <span className="text-amber-600 block sm:inline">{highlightedTitle}</span>}
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl font-light">
            {description}
          </p>

          {/* Action CTAs */}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              {primaryCta && (
                <Button
                  id="page-hero-primary-cta"
                  variant="primary"
                  size="lg"
                  href={primaryCta.href}
                  onClick={primaryCta.onClick}
                >
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  id="page-hero-secondary-cta"
                  variant="outline"
                  size="lg"
                  href={secondaryCta.href}
                  onClick={secondaryCta.onClick}
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
