import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Cpu, Activity, Move, Shield } from 'lucide-react';

export const CADVisualizer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [t, setT] = useState(0);
  const [selectedAxis, setSelectedAxis] = useState<'XYZ' | 'Z-ONLY' | 'ROT'>('XYZ');
  const [loadMass, setLoadMass] = useState(180); // kg
  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setT((prev) => (prev + 0.03 * speedMultiplier) % (Math.PI * 2));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying, speedMultiplier]);

  // Kinematic calculations for 3-axis lifting gantry + robotic wrist
  const carriageX = 250 + Math.sin(t) * 120;
  const hoistHeight = 160 + Math.cos(t * 1.5) * 60;
  const wristAngle = Math.sin(t * 0.8) * 25; // degrees
  const verticalForce = (loadMass * 9.81 + Math.sin(t * 3) * 45).toFixed(1);
  const cycleCount = Math.floor(t / (Math.PI * 2));

  return (
    <div className="relative bg-[#0F172A] text-white border border-slate-700 p-4 sm:p-6 shadow-2xl overflow-hidden font-sans">
      {/* Top telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-950/60 border border-amber-500/40 font-mono text-xs text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>KINEMATICS SIMULATOR // REV 2.4</span>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-slate-400">
            AXIS: <strong className="text-white">{selectedAxis}</strong>
          </span>
        </div>

        {/* Play / Pause / Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white transition-colors border border-slate-700"
            title={isPlaying ? 'Pause Simulation' : 'Run Simulation'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
          </button>
          <button
            onClick={() => { setT(0); setIsPlaying(true); }}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700"
            title="Reset Coordinates"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main CAD Viewport Canvas */}
      <div className="relative bg-[#090D16] border border-slate-800 h-64 sm:h-80 w-full overflow-hidden flex items-center justify-center">
        {/* CAD Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, #D97706 1px, transparent 1px),
              linear-gradient(to bottom, #D97706 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Technical Coordinate HUD Overlays */}
        <div className="absolute top-3 left-3 font-mono text-[10px] text-slate-400 space-y-1 select-none pointer-events-none">
          <div>POS_X: <span className="text-amber-400">{carriageX.toFixed(1)} mm</span></div>
          <div>POS_Z: <span className="text-amber-400">{hoistHeight.toFixed(1)} mm</span></div>
          <div>ROT_THETA: <span className="text-amber-400">{wristAngle.toFixed(1)}°</span></div>
          <div>DYNAMIC_LOAD: <span className="text-amber-300">{verticalForce} N</span></div>
        </div>

        <div className="absolute bottom-3 right-3 font-mono text-[10px] text-slate-400 flex items-center gap-2 select-none pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span>CLOSED_LOOP_ACTIVE</span>
        </div>

        {/* Dynamic Vector Schematic SVG */}
        <svg viewBox="0 0 500 300" className="w-full h-full max-h-72">
          <defs>
            <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="cableGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          {/* Gantry Structural Posts */}
          <line x1="60" y1="40" x2="60" y2="270" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <line x1="440" y1="40" x2="440" y2="270" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <line x1="50" y1="270" x2="450" y2="270" stroke="#1E293B" strokeWidth="4" />

          {/* Upper Bridge Beam */}
          <rect x="50" y="40" width="400" height="18" fill="url(#beamGradient)" stroke="#475569" strokeWidth="1" rx="2" />
          
          {/* Measurement ticks on beam */}
          {[100, 150, 200, 250, 300, 350, 400].map((tick) => (
            <line key={tick} x1={tick} y1="40" x2={tick} y2="45" stroke="#94A3B8" strokeWidth="1" />
          ))}

          {/* Traveling Carriage (X-Axis) */}
          <g transform={`translate(${carriageX - 25}, 36)`}>
            <rect width="50" height="26" fill="#D97706" stroke="#F59E0B" strokeWidth="1.5" rx="2" />
            <circle cx="15" cy="5" r="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1" />
            <circle cx="35" cy="5" r="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="1" />
            <text x="25" y="18" fill="#FFFFFF" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              PT-Z1
            </text>
          </g>

          {/* Telescopic Hoist Mast / Cable (Z-Axis) */}
          <line 
            x1={carriageX} 
            y1="62" 
            x2={carriageX} 
            y2={hoistHeight} 
            stroke="url(#cableGradient)" 
            strokeWidth="3" 
            strokeDasharray="4 2"
          />

          {/* Articulating Gripper / End-Effector Payload */}
          <g transform={`translate(${carriageX}, ${hoistHeight}) rotate(${wristAngle})`}>
            {/* Wrist housing */}
            <circle cx="0" cy="0" r="10" fill="#1E293B" stroke="#D97706" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#F59E0B" />
            
            {/* Tool fixture */}
            <path d="M-20,10 L20,10 L16,22 L-16,22 Z" fill="#334155" stroke="#64748B" strokeWidth="1" />
            
            {/* Gripper jaws */}
            <rect x="-24" y="22" width="8" height="20" fill="#D97706" rx="1" />
            <rect x="16" y="22" width="8" height="20" fill="#D97706" rx="1" />

            {/* Industrial Workpiece / Payload */}
            <rect x="-18" y="28" width="36" height="28" fill="#1E2430" stroke="#F59E0B" strokeWidth="1.5" rx="1" />
            <text x="0" y="46" fill="#F59E0B" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {loadMass} KG
            </text>

            {/* Center-of-Gravity Crosshair */}
            <circle cx="0" cy="42" r="3" fill="none" stroke="#EF4444" strokeWidth="1" />
            <line x1="-5" y1="42" x2="5" y2="42" stroke="#EF4444" strokeWidth="1" />
            <line x1="0" y1="37" x2="0" y2="47" stroke="#EF4444" strokeWidth="1" />
          </g>

          {/* Dimension indicator lines */}
          <line x1="60" y1="285" x2={carriageX} y2="285" stroke="#64748B" strokeWidth="1" strokeDasharray="2 2" />
          <text x={(60 + carriageX) / 2} y="295" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">
            ΔX: {Math.abs(carriageX - 60).toFixed(0)}mm
          </text>
        </svg>
      </div>

      {/* Interactive Control Parameters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-3 border-t border-slate-700 font-mono text-xs">
        <div className="p-2 bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase flex items-center gap-1">
            <Move className="w-3 h-3 text-amber-500" /> Motion Mode
          </div>
          <div className="mt-1 flex gap-1">
            {(['XYZ', 'Z-ONLY', 'ROT'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedAxis(mode)}
                className={`px-1.5 py-0.5 text-[10px] transition-colors ${
                  selectedAxis === mode 
                    ? 'bg-amber-600 text-white font-bold' 
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="p-2 bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase flex items-center gap-1">
            <Shield className="w-3 h-3 text-emerald-400" /> Safety Factor
          </div>
          <div className="mt-1 font-bold text-emerald-400 text-xs">
            4.2x (FEA RATED)
          </div>
        </div>

        <div className="p-2 bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase flex items-center gap-1">
            <Cpu className="w-3 h-3 text-amber-400" /> Simulation Payload
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <input 
              type="range" 
              min="50" 
              max="500" 
              step="10"
              value={loadMass} 
              onChange={(e) => setLoadMass(Number(e.target.value))}
              className="w-16 accent-amber-500 h-1"
            />
            <span className="text-white text-[11px]">{loadMass}kg</span>
          </div>
        </div>

        <div className="p-2 bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-400" /> Speed Scale
          </div>
          <div className="mt-1 flex gap-1">
            {[0.5, 1, 2].map((spd) => (
              <button
                key={spd}
                onClick={() => setSpeedMultiplier(spd)}
                className={`px-1.5 py-0.5 text-[10px] transition-colors ${
                  speedMultiplier === spd 
                    ? 'bg-amber-600 text-white font-bold' 
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
