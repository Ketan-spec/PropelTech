import React, { useState } from 'react';
import { Page, ProjectItem, ProjectStatus } from '../types';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS_DATA } from '../data/projects';
import { ShieldAlert, Layers, Filter } from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: Page) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onSelectProject
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredProjects = selectedStatus === 'ALL'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.status === selectedStatus);

  const statuses: { label: string; value: string }[] = [
    { label: 'All Projects', value: 'ALL' },
    { label: 'Development', value: 'DEVELOPMENT' },
    { label: 'Concept', value: 'CONCEPT' },
    { label: 'R&D', value: 'R&D' }
  ];

  return (
    <div className="w-full">
      {/* 1. PAGE HERO */}
      <PageHero
        category="DEVELOPMENT PORTFOLIO"
        title="Engineering in"
        highlightedTitle="Progress."
        description="PropelTech is developing a portfolio of industrial lifting, automation and material-handling technologies engineered to solve heavy-load manufacturing challenges."
        coordinates="PORTFOLIO // ACTIVE R&D"
        primaryCta={{
          label: "Propose a Technical Challenge",
          href: "#contact",
          onClick: () => onNavigate('contact')
        }}
      />

      {/* 2. TRANSPARENT DEVELOPMENT DISCLOSURE */}
      <div className="bg-[#F2F2EF] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-start sm:items-center gap-3 text-xs text-slate-600">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <strong className="text-slate-900 font-bold">Engineering Pipeline Disclosure:</strong> All initiatives showcased on this page represent active laboratory research, kinematic modeling, or prototype assemblies. They demonstrate engineering direction and architecture rather than finalized commercial off-the-shelf catalog products.
            </div>
          </div>
        </div>
      </div>

      {/* 3. PROJECTS FILTER & SHOWCASE GRID */}
      <section className="py-16 md:py-24 bg-[#F9F9F7] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          {/* Status Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">
                STAGE FILTER:
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {statuses.map((st) => (
                <button
                  key={st.value}
                  onClick={() => setSelectedStatus(st.value)}
                  className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-widest transition-colors ${
                    selectedStatus === st.value
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>

          {/* Architectural System Notice */}
          <div className="mt-16 p-8 bg-white border border-slate-200 text-center max-w-3xl mx-auto shadow-xs">
            <Layers className="w-8 h-8 text-amber-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">
              Custom Engineering & Joint Development
            </h3>
            <p className="text-sm text-slate-600 mt-2 max-w-xl mx-auto leading-relaxed font-light">
              Have a bespoke industrial requirement not covered by our existing R&D pipeline? PropelTech collaborates with manufacturing partners on tailored mechatronic automation initiatives.
            </p>
            <div className="mt-5">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900 uppercase tracking-widest hover:text-amber-600 transition-colors"
              >
                <span>Initiate Engineering Dialogue</span>
                <span>→</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FINAL CTA */}
      <CTASection onTalkToEngineer={() => onNavigate('contact')} />
    </div>
  );
};
