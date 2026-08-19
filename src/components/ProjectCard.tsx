import React from 'react';
import { ProjectItem } from '../types';
import { StatusBadge } from './StatusBadge';
import { ArrowRight, Cpu, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  id?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  id
}) => {
  return (
    <div
      id={id || `project-card-${project.id}`}
      className="group bg-white border border-slate-200 overflow-hidden transition-all duration-300 hover:border-slate-900 hover:shadow-md flex flex-col justify-between"
    >
      <div>
        {/* Top visual preview / schematic banner */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          
          {/* Status Badge in corner */}
          <div className="absolute top-3 left-3 z-10">
            <StatusBadge status={project.status} size="sm" />
          </div>

          {/* Project ID stamp */}
          <div className="absolute bottom-3 right-3 font-mono text-[10px] text-slate-300 tracking-widest uppercase bg-slate-900/90 px-2 py-0.5 border border-slate-700">
            REF: PT-{project.id.toUpperCase().slice(0, 8)}
          </div>
        </div>

        {/* Content area */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-600 font-bold uppercase mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.statusDescription}</span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-amber-600 transition-colors leading-snug">
            {project.title}
          </h3>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3 font-light">
            {project.shortDescription}
          </p>

          {/* Target Parameters Chips */}
          {project.targetParameters && project.targetParameters.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 font-mono text-xs">
              {project.targetParameters.slice(0, 2).map((param, idx) => (
                <div key={idx} className="bg-slate-50 p-2 border border-slate-200">
                  <span className="block text-[10px] text-slate-500 uppercase truncate">{param.label}</span>
                  <span className="font-bold text-slate-900">{param.value} {param.unit}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 pb-6 pt-2">
        <button
          onClick={() => onSelect(project)}
          className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-slate-100 hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-900 text-xs font-bold tracking-widest uppercase transition-all duration-200"
        >
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>INSPECT ARCHITECTURE</span>
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
