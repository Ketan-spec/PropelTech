import React, { useState } from 'react';
import { Page } from '../types';
import { PageHero } from '../components/PageHero';
import { 
  Radio, 
  BatteryCharging, 
  Layers, 
  Disc, 
  CheckCircle2, 
  Mail,
  ShieldAlert,
  ArrowRight,
  Maximize2,
  Gauge,
  Cpu,
  Boxes,
  Zap,
  RotateCw
} from 'lucide-react';

interface EngineeringPageProps {
  onNavigate: (page: Page) => void;
}

interface EngineeringArea {
  id: string;
  stepNumber: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  specs: { label: string; value: string }[];
  keyTradeoff: string;
}

const ENGINEERING_AREAS: EngineeringArea[] = [
  {
    id: 'navigation',
    stepNumber: '01',
    code: '01 // NAVIGATION',
    title: 'Perception & Navigation',
    subtitle: '3D LiDAR SLAM & Dynamic Mapping',
    description: 'Evaluated and selected a 3D LiDAR-based navigation approach for real-time mapping and obstacle awareness — built for a floor shared with people and other equipment, not a clear-path assumption.',
    icon: <Radio className="w-6 h-6 text-amber-500" />,
    specs: [
      { label: 'SENSING MODALITY', value: '3D Solid-State / Multi-Channel LiDAR' },
      { label: 'LOCALIZATION', value: 'LiDAR-SLAM with Point-Cloud Odometry' },
      { label: 'ENVIRONMENT ASSUMPTION', value: 'Dynamic Shared Plant Floor (Non-Static)' },
      { label: 'SAFETY ZONE CLASSIFICATION', value: 'Dual-Field 360° Safety Envelopes' }
    ],
    keyTradeoff: 'Selected 3D LiDAR over pure 2D/magnetic tape to eliminate fixed floor guide markers and enable agile real-time path re-planning around dynamic forklift and pedestrian traffic.'
  },
  {
    id: 'power',
    stepNumber: '02',
    code: '02 // POWER',
    title: 'Power System',
    subtitle: 'LiFePO4 Architecture & Duty-Cycle Sizing',
    description: 'Sized a LiFePO4 battery architecture against real duty-cycle math — multiple pick-lift-transport-return cycles per shift — rather than a generic runtime spec, including vendor evaluation for cell and pack selection.',
    icon: <BatteryCharging className="w-6 h-6 text-amber-500" />,
    specs: [
      { label: 'CHEMISTRY', value: 'Lithium Iron Phosphate (LiFePO4)' },
      { label: 'DUTY-CYCLE BASIS', value: 'Multi-Shift Pick-Lift-Transport-Return Math' },
      { label: 'THERMAL & SAFETY PROFILE', value: 'High Thermal Stability, 2000+ Cycle Life' },
      { label: 'CHARGING STRATEGY', value: 'Fast Opportunity & Floor Contact Docking' }
    ],
    keyTradeoff: 'Prioritized LiFePO4 over standard NMC chemistry for superior thermal stability in harsh ambient plant conditions and resilience under continuous fast-charge opportunity cycles.'
  },
  {
    id: 'lifting',
    stepNumber: '03',
    code: '03 // LIFTING MECHANISM',
    title: 'Lifting & Structural Design',
    subtitle: 'Underride Lift & Load Geometry Sizing',
    description: 'Designed an underride-lift approach around real load geometry — the actual shape and weight distribution of the carts it would need to carry — including evaluation of lifting/rotating mechanism hardware rated for the target payload class.',
    icon: <Layers className="w-6 h-6 text-amber-500" />,
    specs: [
      { label: 'TARGET PAYLOAD CLASS', value: '500 kg Nominal Payload Capacity' },
      { label: 'ACTUATION MECHANISM', value: 'High-Torque Synchronized Pinion / Scissor' },
      { label: 'LOAD INTERFACE', value: 'Underride Pin & Friction Plate Docking' },
      { label: 'STRUCTURAL BASE', value: 'Low-Deflection FEA-Validated Steel Chassis' }
    ],
    keyTradeoff: 'Configured low-profile underride clearance to dock beneath standard production cart wheelbases while maintaining adequate ground clearance across industrial expansion joints.'
  },
  {
    id: 'drivetrain',
    stepNumber: '04',
    code: '04 // DRIVETRAIN',
    title: 'Drivetrain',
    subtitle: 'Differential Drive & High-Torque Motor Sizing',
    description: 'Evaluated drive-wheel motor options sized to the target chassis weight and full payload class, balancing torque, speed, and duty-cycle requirements.',
    icon: <Disc className="w-6 h-6 text-amber-500" />,
    specs: [
      { label: 'DRIVE ARCHITECTURE', value: 'Dual Differential Drive with Center Pivot' },
      { label: 'MOTOR TYPE', value: 'High-Torque BLDC Integrated Hub Units' },
      { label: 'DUTY CYCLE SIZING', value: 'Full Continuous-Load Thermal Margins' },
      { label: 'BRAKING MECHANICS', value: 'Electromagnetic Fail-Safe Holding Brakes' }
    ],
    keyTradeoff: 'Calculated motor continuous torque around full acceleration with 500kg payload up standard ramp inclines, avoiding under-spec motor overheating on high-frequency transfer loops.'
  }
];

export const EngineeringPage: React.FC<EngineeringPageProps> = ({ onNavigate }) => {
  const [selectedAreaId, setSelectedAreaId] = useState<string>('navigation');

  const activeArea = ENGINEERING_AREAS.find((a) => a.id === selectedAreaId) || ENGINEERING_AREAS[0];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <PageHero
        category="ENGINEERING DISCLOSURE"
        title="Real Engineering."
        highlightedTitle="No Sales Pitch."
        description="PropelTech is an early-stage engineering company. This isn't a catalog of finished products or client deployments — it's the real design and engineering work behind a complete AMR concept, done to the depth a real deployment requires."
        coordinates="PROPELTECH // ENGINEERING, NOT SALES PITCH"
        primaryCta={{
          label: "TALK TO AN ENGINEER",
          href: "mailto:solutions@propeltech.co.in"
        }}
      />

      {/* 2. THE PROBLEM WE ENGINEERED AROUND */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                THE BASELINE PROBLEM
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              The Problem We Engineered Around
            </h2>
            
            <p className="mt-6 text-base sm:text-lg text-slate-700 leading-relaxed font-light">
              Moving heavy carts and components across a warehouse or plant floor manually is slow, inconsistent, and hard on people. We used this problem — a 500kg-class cart transport scenario — as the basis for a complete AMR engineering exercise: real load math, real component evaluation, real tradeoffs, from the ground up.
            </p>

            <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 border border-slate-200">
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">Target Scenario</span>
                <span className="font-bold text-sm text-slate-900">500kg Cart Transport</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200">
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">Engineering Depth</span>
                <span className="font-bold text-sm text-slate-900">First-Principles Sizing</span>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200">
                <span className="font-mono text-[10px] text-slate-500 uppercase block mb-1">Operating Model</span>
                <span className="font-bold text-sm text-slate-900">Shared Floor Autonomy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ENGINEERING BREAKDOWN (Dark Dashboard Visual Style) */}
      <section className="py-16 md:py-24 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-500 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                SUBSYSTEM ARCHITECTURE // 4 CORE FOCUS AREAS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Interactive Engineering Breakdown
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl font-light">
              Select an engineering focus area below to examine the specific component evaluation, design constraints, and technical parameters.
            </p>
          </div>

          {/* Interactive Navigation Tabs / Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {ENGINEERING_AREAS.map((area) => {
              const isSelected = area.id === selectedAreaId;
              return (
                <button
                  key={area.id}
                  onClick={() => setSelectedAreaId(area.id)}
                  className={`text-left p-5 transition-all duration-200 border ${
                    isSelected
                      ? 'bg-slate-800/90 border-amber-500 ring-1 ring-amber-500/50 shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-slate-500'}`}>
                      {area.code}
                    </span>
                    <div className={`p-1.5 rounded ${isSelected ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
                      {area.icon}
                    </div>
                  </div>
                  <div className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {area.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 truncate">
                    {area.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Detail Display Panel (Dark Technical Console) */}
          <div className="bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
            
            {/* Console Bar */}
            <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-amber-400 font-bold">{activeArea.code}</span>
                <span>//</span>
                <span className="text-slate-300 uppercase tracking-wider">{activeArea.title}</span>
              </div>
              <span className="hidden sm:inline-block text-slate-600">ENGINEERING_SPEC // VER_1.0</span>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* Left Column: Description & Technical Diagram */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-xs text-amber-500 font-bold uppercase tracking-widest block mb-2">
                    {activeArea.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {activeArea.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                  {activeArea.description}
                </p>

                {/* Technical Tradeoff Callout */}
                <div className="p-4 bg-slate-950/80 border-l-2 border-amber-500 border-y border-r border-slate-800">
                  <div className="flex items-center gap-2 mb-1.5 font-mono text-[11px] text-amber-400 font-bold uppercase tracking-wider">
                    <span>Engineering Rationale & Tradeoff Analysis</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    {activeArea.keyTradeoff}
                  </p>
                </div>

                {/* Schematic Vector Visualizer (No stock photos of people or 3rd party robots) */}
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xs">
                  <div className="flex items-center justify-between mb-4 font-mono text-[10px] text-slate-500 uppercase">
                    <span>SUBSYSTEM SCHEMATIC ARCHITECTURE</span>
                    <span className="text-amber-500">FIRST-PRINCIPLES SIZED</span>
                  </div>

                  {activeArea.id === 'navigation' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Radio className="w-4 h-4 text-amber-400" />
                          <span>3D LiDAR Sensing Arc</span>
                        </div>
                        <span className="text-emerald-400 text-[11px]">360° Real-Time Point Cloud</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-amber-400" />
                          <span>SLAM & Localization Layer</span>
                        </div>
                        <span className="text-amber-400 text-[11px]">Dynamic Obstacle Avoidance</span>
                      </div>
                    </div>
                  )}

                  {activeArea.id === 'power' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-amber-400" />
                          <span>LiFePO4 Cell Selection</span>
                        </div>
                        <span className="text-emerald-400 text-[11px]">Multi-Shift Duty Sizing</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <BatteryCharging className="w-4 h-4 text-amber-400" />
                          <span>BMS & Fast-Charge Interface</span>
                        </div>
                        <span className="text-amber-400 text-[11px]">Opportunity Docking Support</span>
                      </div>
                    </div>
                  )}

                  {activeArea.id === 'lifting' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-amber-400" />
                          <span>Low-Profile Underride Mechanism</span>
                        </div>
                        <span className="text-emerald-400 text-[11px]">500 kg Rated Lift Force</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <RotateCw className="w-4 h-4 text-amber-400" />
                          <span>Cart Engagement & Rotation</span>
                        </div>
                        <span className="text-amber-400 text-[11px]">Center-of-Gravity Locked</span>
                      </div>
                    </div>
                  )}

                  {activeArea.id === 'drivetrain' && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Disc className="w-4 h-4 text-amber-400" />
                          <span>Dual BLDC Drive Units</span>
                        </div>
                        <span className="text-emerald-400 text-[11px]">Continuous Torque Verified</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 text-slate-300">
                        <div className="flex items-center gap-2">
                          <Gauge className="w-4 h-4 text-amber-400" />
                          <span>Differential Kinematics</span>
                        </div>
                        <span className="text-amber-400 text-[11px]">Zero-Radius In-Place Turning</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Specification Matrix */}
              <div className="lg:col-span-5 bg-slate-950 p-6 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      TECHNICAL PARAMETERS
                    </span>
                    <span className="font-mono text-[10px] text-amber-400">
                      AMR-500 REF
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    {activeArea.specs.map((spec, idx) => (
                      <div key={idx} className="pb-3 border-b border-slate-900 last:border-0">
                        <span className="text-[10px] text-slate-500 uppercase block mb-1">
                          {spec.label}
                        </span>
                        <span className="text-slate-200 font-semibold leading-snug block">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800">
                  <a
                    href="mailto:solutions@propeltech.co.in"
                    className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-wider text-center block transition-colors"
                  >
                    DISCUSS THIS ARCHITECTURE
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. WHERE THIS STANDS */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-amber-600 inline-block" />
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                ENGINEERING MILESTONE
              </span>
            </div>
            
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Where This Stands
            </h2>
            
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed font-light">
              Design and vendor evaluation completed for a 500kg-class underride-lifting AMR concept — navigation, power, drivetrain, and lifting mechanism all engineered and specced.
            </p>

            <div className="mt-8 p-4 bg-amber-50/60 border border-amber-200 font-mono text-xs text-amber-900 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold uppercase block mb-0.5">COMPLETED DESIGN & VENDOR SPECIFICATION</span>
                <span className="text-slate-700 font-sans font-light text-xs">
                  Full electro-mechanical system calculations, duty-cycle simulations, and subsystem bill-of-materials established for autonomous industrial material transfer.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CAPABILITY STATEMENT */}
      <section className="py-16 md:py-20 bg-[#F2F2EF] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-slate-400 uppercase block mb-3">
              OUR ENGINEERING PRINCIPLE
            </span>
            <p className="text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
              This is how we approach every engineering problem — real load math, real component evaluation, real tradeoffs — whether it's an autonomous mobile robot, a fixed automation cell, or an aerial platform.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-16 sm:py-20 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Have a Hard Automation Problem?
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-xl mx-auto font-light">
            Let's talk it through.
          </p>
          <div className="mt-8">
            <a
              href="mailto:solutions@propeltech.co.in"
              className="inline-flex items-center px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>TALK TO AN ENGINEER</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
