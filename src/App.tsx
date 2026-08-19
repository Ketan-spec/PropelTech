/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Page, ProjectItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PROJECTS_DATA } from './data/projects';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync hash routing with URL
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const validPages: Page[] = ['home', 'solutions', 'industries', 'technology', 'projects', 'about', 'contact'];
      
      if (hash.startsWith('project/')) {
        const projectId = hash.replace('project/', '');
        const found = PROJECTS_DATA.find((p) => p.id === projectId);
        if (found) {
          setSelectedProject(found);
          setCurrentPage('projects');
          return;
        }
      }

      if (validPages.includes(hash as Page)) {
        setCurrentPage(hash as Page);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9F7] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      {/* Sticky Global Navbar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Content View Container with smooth transition */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full"
          >
            {currentPage === 'home' && (
              <HomePage 
                onNavigate={navigateTo} 
                onSelectProject={handleSelectProject} 
              />
            )}
            {currentPage === 'solutions' && (
              <SolutionsPage 
                onNavigate={navigateTo} 
              />
            )}
            {currentPage === 'industries' && (
              <IndustriesPage 
                onNavigate={navigateTo} 
              />
            )}
            {currentPage === 'technology' && (
              <TechnologyPage 
                onNavigate={navigateTo} 
              />
            )}
            {currentPage === 'projects' && (
              <ProjectsPage 
                onNavigate={navigateTo} 
                onSelectProject={handleSelectProject} 
              />
            )}
            {currentPage === 'about' && (
              <AboutPage 
                onNavigate={navigateTo} 
              />
            )}
            {currentPage === 'contact' && (
              <ContactPage 
                onNavigate={navigateTo} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Global Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Reusable Project Detail Inspector Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onTalkToEngineer={() => navigateTo('contact')}
      />
    </div>
  );
}

