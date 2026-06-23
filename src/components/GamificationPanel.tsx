import React from 'react';
import { Award, LockKeyhole, Shield, Flame, Zap } from 'lucide-react';

export function GamificationPanel() {
  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center gap-2 mb-2">
        <Award className="w-5 h-5 text-amber-400" />
        <h2 className="text-lg font-bold bg-gradient-to-r from-amber-400 to-yellow-200 bg-clip-text text-transparent uppercase tracking-wider">
          ⭐ Engage & Earn
        </h2>
      </div>

      {/* Hero Rank Gauge */}
      <div className="flex flex-col gap-3">
        <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Progress</h3>
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-[70px] h-[70px] flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="35" cy="35" r="30" className="stroke-slate-800 fill-none" strokeWidth="4" />
              <circle
                cx="35"
                cy="35"
                r="30"
                className="stroke-cyan-500 fill-none drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={`${188.5 * 0.65} 188.5`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)] tracking-tighter">65<span className="text-[10px] text-slate-400">%</span></span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center">
            <span className="text-xs font-bold text-slate-100 mb-1">City Hero Ranking</span>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-1">
               <div className="bg-cyan-500 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
            </div>
            <span className="text-xs font-bold text-slate-300">Level 3</span>
            <span className="text-[10px] text-slate-400 mt-1 font-medium text-center">Hero Rank: <strong className="text-slate-200">Sentinel</strong></span>
          </div>
        </div>
      </div>

      {/* Milestone Badges */}
      <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">Achievements</h3>
      <div className="grid grid-cols-2 gap-3 relative">
        <div className="flex flex-col items-center gap-2 group">
          <div className="relative w-16 h-18">
            <div className="absolute inset-0 bg-amber-500/20 blur-md rounded-full group-hover:bg-amber-500/40 transition-colors" />
            <div 
              className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', padding: '2px', background: 'linear-gradient(to bottom, rgba(245,158,11,0.8), rgba(251,191,36,0.8))' }}
            >
              <div 
                className="w-full h-full bg-slate-900 flex items-center justify-center"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
              >
                <Flame className="w-6 h-6 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-wider w-16 text-center leading-tight">Pothole Patrol</span>
        </div>
        
        <div className="flex flex-col items-center gap-2 group">
           <div className="relative w-16 h-18">
            <div className="absolute inset-0 bg-emerald-500/20 blur-md rounded-full group-hover:bg-emerald-500/40 transition-colors" />
            <div 
              className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', padding: '2px', background: 'linear-gradient(to bottom, rgba(16,185,129,0.8), rgba(34,211,238,0.8))' }}
            >
              <div 
                className="w-full h-full bg-slate-900 flex items-center justify-center"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
              >
                <Shield className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-wider w-16 text-center leading-tight">Bridge Watch</span>
        </div>
        
        <div className="col-span-2 flex flex-col items-center gap-2 group mt-2 opacity-70">
           <div className="relative w-12 h-14">
            <div 
              className="absolute inset-0 flex items-center justify-center bg-slate-700/80"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', padding: '2px' }}
            >
              <div 
                className="w-full h-full bg-slate-900 border border-slate-800 flex items-center justify-center"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
              >
                <LockKeyhole className="w-5 h-5 text-slate-500" />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center leading-tight">Unlock at Level 5<br/>Street Smart</span>
        </div>
      </div>

      <div className="w-full h-px bg-slate-800 my-1" />

      {/* Leaderboard */}
      <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Leaderboard Preview</h3>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-mono text-xs">1.</span>
            <span className="text-sm font-medium text-slate-200">user_a</span>
          </div>
          <span className="text-[10px] font-mono text-amber-400">(1200 EXP)</span>
        </div>
        <div className="w-full h-px bg-slate-800/50" />
        <div className="flex justify-between items-center text-sm pb-1">
          <div className="flex items-center gap-2">
            <span className="text-blue-400 font-mono text-xs">2.</span>
            <span className="text-sm font-medium text-slate-200">you</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">(950 EXP)</span>
        </div>
        <div className="w-full h-px bg-slate-800/50" />
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-mono text-xs">3.</span>
            <span className="text-sm font-medium text-slate-400">user_c</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">(880 EXP)</span>
        </div>
      </div>
    </div>
  );
}
