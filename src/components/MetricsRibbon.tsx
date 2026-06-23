import React from 'react';

interface MetricsRibbonProps {
  metrics?: {
    totalIssues: number;
    totalCost: number;
    highRiskCount: number;
  };
}

export function MetricsRibbon({ metrics }: MetricsRibbonProps) {
  // Safe fallbacks to prevent "Cannot read property of undefined" white-screen crashes
  const totalIssues = metrics?.totalIssues ?? 0;
  const totalCost = metrics?.totalCost ?? 0;
  const highRiskCount = metrics?.highRiskCount ?? 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
      {/* 📊 Total Issues Logged Card */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-cyan-500/50 rounded-xl p-5 shadow-[0_0_15px_rgba(34,211,238,0.2),inset_0_0_15px_rgba(34,211,238,0.1)] transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Total Issues Logged</p>
            <h3 className="text-4xl font-bold text-cyan-400 mt-2 tracking-tight drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
              {totalIssues}
            </h3>
          </div>
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 💰 Cumulative Repair Valuations Card */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-emerald-500/50 rounded-xl p-5 shadow-[0_0_15px_rgba(16,185,129,0.2),inset_0_0_15px_rgba(16,185,129,0.1)] transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Cumulative Valuations</p>
            <div className="flex items-baseline gap-1.5 mt-2">
              <h3 className="text-4xl font-bold text-emerald-400 tracking-tight drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
                {totalCost.toLocaleString('en-IN')}
              </h3>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">INR</span>
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-lg font-bold w-10 h-10 flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.3)]">
            ₹
          </div>
        </div>
      </div>

      {/* 🚨 High-Risk Safety Alarms Card */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-rose-500/50 rounded-xl p-5 shadow-[0_0_15px_rgba(244,63,94,0.2),inset_0_0_15px_rgba(244,63,94,0.1)] transition-all flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">High-Risk Alarms</p>
            <div className="flex items-center gap-3">
              <h3 className={`text-4xl font-bold mt-2 tracking-tight drop-shadow-[0_0_8px_rgba(244,63,94,0.6)] ${highRiskCount > 0 ? 'text-rose-500 animate-pulse' : 'text-slate-300'}`}>
                {highRiskCount}
              </h3>
               {highRiskCount > 0 && (
                  <svg className="w-8 h-8 text-rose-500 animate-pulse mt-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
               )}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.3)]">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}