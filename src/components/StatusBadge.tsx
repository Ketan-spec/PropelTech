import React from 'react';
import { ProjectStatus } from '../types';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
  className?: string;
  id?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  className = '',
  id
}) => {
  const statusConfig = {
    CONCEPT: {
      bg: 'bg-slate-100',
      text: 'text-slate-700',
      border: 'border-slate-300',
      dot: 'bg-slate-500',
      pulse: false
    },
    'R&D': {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-300',
      dot: 'bg-amber-600',
      pulse: true
    },
    DEVELOPMENT: {
      bg: 'bg-amber-100',
      text: 'text-amber-900',
      border: 'border-amber-400',
      dot: 'bg-amber-600',
      pulse: true
    },
    PROTOTYPE: {
      bg: 'bg-slate-900',
      text: 'text-white',
      border: 'border-slate-900',
      dot: 'bg-amber-500',
      pulse: false
    },
    'COMING SOON': {
      bg: 'bg-slate-100',
      text: 'text-slate-800',
      border: 'border-slate-300',
      dot: 'bg-slate-600',
      pulse: false
    }
  };

  const config = statusConfig[status] || statusConfig.CONCEPT;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      id={id}
      className={`inline-flex items-center gap-1.5 font-mono font-bold tracking-wider uppercase border ${config.bg} ${config.text} ${config.border} ${sizeClasses} ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {config.pulse && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${config.dot}`} />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${config.dot}`} />
      </span>
      <span>STATUS: {status}</span>
    </span>
  );
};
