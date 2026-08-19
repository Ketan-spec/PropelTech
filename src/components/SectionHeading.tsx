import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  badge?: string;
  className?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  badge,
  className = '',
  id
}) => {
  const isCenter = align === 'center';

  return (
    <div id={id} className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      <div className={`flex items-center gap-3 mb-4 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        {eyebrow && (
          <div className="flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-amber-600 inline-block" />
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
              {eyebrow}
            </span>
          </div>
        )}
        {badge && (
          <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-amber-100 text-amber-800 border border-amber-300">
            {badge}
          </span>
        )}
      </div>

      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-light">
          {description}
        </p>
      )}
    </div>
  );
};
