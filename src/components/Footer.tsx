import React from 'react';
import { Page } from '../types';
import { ShieldCheck, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="bg-[#0F172A] text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand and Positioning Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tighter text-white font-sans">
                PROPEL<span className="text-amber-500">TECH</span>
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm font-light">
              Engineering autonomous mobile robots, plant automation systems, and precision industrial rubber, sealing, and polymer components.
            </p>

            <div className="pt-2 flex flex-col gap-2.5 font-mono text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <span>ESTABLISHED INDUSTRIAL MANUFACTURING & R&D</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a 
                  href="mailto:solutions@propeltech.co.in" 
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  solutions@propeltech.co.in
                </a>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a 
                  href="tel:+919834410962" 
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  +91 98344 10962
                </a>
                <span className="text-slate-600">/</span>
                <a 
                  href="tel:+919566980125" 
                  className="text-amber-400 hover:text-amber-300 transition-colors"
                >
                  +91 95669 80125
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1 font-sans text-xs text-slate-300 font-light">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  No.12/23, SIDCO Industrial Estate, Orikkai, Kancheepuram Dist., Kancheepuram - 631 502
                </span>
              </div>
            </div>
          </div>

          {/* Core Domains Column */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4">
              Core Solutions
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase tracking-wider text-slate-400">
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  AMR & AGV Systems
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Automation & Integration
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Aerial & UAV Systems
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    sessionStorage.setItem('solutions_active_tab', 'materials');
                    onNavigate('solutions');
                  }} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Industrial Rubber & Polymer Solutions
                </button>
              </li>
            </ul>
          </div>

          {/* Industry Focus Column */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4">
              Industry Sectors
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase tracking-wider text-slate-400">
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Automotive & EV Manufacturing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Warehousing & Intralogistics
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Manufacturing & Heavy Engineering
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Defense & Surveillance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Pharmaceuticals & Medical Devices
                </button>
              </li>
            </ul>
          </div>

          {/* Corporate Navigation Column */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase tracking-wider text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-amber-400 transition-colors text-left">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-amber-400 transition-colors text-left">
                  Solutions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('engineering')} className="hover:text-amber-400 transition-colors text-left">
                  Engineering
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition-colors text-left">
                  About PropelTech
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors text-left flex items-center gap-1 text-amber-400 font-bold">
                  <span>Talk to an Engineer</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & transparent disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © 2026 PROPELTECH SYSTEMS. ALL RIGHTS RESERVED.
          </div>

          <div className="text-center md:text-right text-[11px] text-slate-400 font-light">
            Industrial lifting, automation and robotic solutions in active R&D development.
          </div>
        </div>
      </div>
    </footer>
  );
};
