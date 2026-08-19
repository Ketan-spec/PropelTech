import React, { useEffect } from 'react';
import { ProjectItem } from '../types';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';
import { 
  X, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  Circle, 
  ArrowRight, 
  ShieldAlert,
  GitPullRequest,
  Check
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onTalkToEngineer?: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onTalkToEngineer
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0F141C]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-4xl rounded-xl shadow-2xl border border-[#CBD5E1] overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#FAFAFB]">
          <div className="flex items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="font-mono text-xs text-[#64748B] hidden sm:inline">
              PROJECT REF: PT-{project.id.toUpperCase()}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0F141C] hover:bg-[#E2E8F0] transition-colors"
            title="Close inspector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans">
          {/* Title & Tagline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F141C] tracking-tight">
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#475569] leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Development Notice Disclaimer */}
          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] flex items-start gap-3 text-xs text-[#475569]">
            <ShieldAlert className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0F141C] font-semibold">Development & Concept Disclosure:</strong> This project represents an active PropelTech engineering exploratory platform. Specifications describe target engineering parameters under active laboratory validation, not commercially commissioned systems.
            </div>
          </div>

          {/* Overview & Industrial Challenge */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  OPERATIONAL CHALLENGE
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-light">
                {project.industrialChallenge}
              </p>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-[1px] w-6 bg-amber-600 inline-block" />
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                  ENGINEERING APPROACH
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed font-light">
                {project.engineeringApproach}
              </p>
            </div>
          </div>

          {/* Target Parameters Matrix */}
          {project.targetParameters && (
            <div>
              <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-amber-600" />
                <span>Target Engineering Parameters</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                {project.targetParameters.map((param, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200">
                    <span className="block text-[10px] text-slate-500 uppercase">{param.label}</span>
                    <span className="text-sm font-bold text-slate-900 mt-1 block">
                      {param.value} {param.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System Architecture */}
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-600" />
              <span>Multi-Layer System Architecture</span>
            </h3>
            <div className="space-y-3">
              {project.systemArchitecture.map((arch, idx) => (
                <div key={idx} className="p-4 bg-slate-50 border border-slate-200">
                  <div className="font-mono text-xs font-bold text-slate-900 mb-2 uppercase">
                    Layer {idx + 1}: {arch.layer}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {arch.components.map((comp, cIdx) => (
                      <li key={cIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack Tags */}
          <div>
            <h3 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">
              Core Technologies & Standards
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologyStack.map((tech, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1 bg-slate-100 text-slate-900 font-mono text-xs font-semibold border border-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Development Milestones */}
          <div>
            <h3 className="font-mono text-xs font-semibold text-[#0F141C] uppercase tracking-wider mb-3 flex items-center gap-2">
              <GitPullRequest className="w-4 h-4 text-[#0284C7]" />
              <span>Development Milestones & Roadmap</span>
            </h3>
            <div className="space-y-2">
              {project.developmentMilestones.map((m, idx) => {
                const isDone = m.status === 'COMPLETED';
                const isCurrent = m.status === 'IN_PROGRESS';
                return (
                  <div 
                    key={idx} 
                    className={`p-3 rounded-lg border flex items-start gap-3 text-xs ${
                      isDone 
                        ? 'bg-[#F0FDF4] border-emerald-200' 
                        : isCurrent 
                        ? 'bg-[#FEFCE8] border-amber-200' 
                        : 'bg-[#F8FAFC] border-slate-200 opacity-75'
                    }`}
                  >
                    {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    {isCurrent && <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 animate-spin" />}
                    {!isDone && !isCurrent && <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0F141C]">{m.phase}</span>
                        <span className="font-mono text-[10px] uppercase font-semibold text-[#475569]">
                          {m.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-[#475569] mt-0.5">{m.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next Engineering Steps */}
          <div className="p-4 rounded-lg bg-[#0F141C] text-white border border-[#1E2430]">
            <div className="font-mono text-xs text-[#38BDF8] uppercase mb-2">
              // IMMEDIATE ENGINEERING NEXT STEPS
            </div>
            <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
              {project.nextSteps.map((step, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#FAFAFB] flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" size="md" onClick={onClose}>
            Close Inspector
          </Button>

          <Button
            variant="accent"
            size="md"
            href="#contact"
            onClick={() => {
              onClose();
              if (onTalkToEngineer) onTalkToEngineer();
            }}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Discuss Project Requirements
          </Button>
        </div>
      </div>
    </div>
  );
};
