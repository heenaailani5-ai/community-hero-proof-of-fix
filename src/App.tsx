import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { MetricsRibbon } from './components/MetricsRibbon';
import { Sidebar } from './components/Sidebar';
import { GamificationPanel } from './components/GamificationPanel';
import { MapPanel } from './components/MapPanel';
import { TerminalLogs, LogEntry } from './components/TerminalLogs';
import { AuditIssue, MetricTotals } from './types';

// Helper to convert file to base64
const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result as string);
  reader.onerror = error => reject(error);
});

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [issues, setIssues] = useState<AuditIssue[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([{
    id: 'boot',
    timestamp: new Date(),
    message: 'System Initialized. Awaiting imagery for structure audit.',
    type: 'info'
  }]);

  const addLog = (message: string, type: LogEntry['type']) => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).slice(2, 11),
      timestamp: new Date(),
      message,
      type
    }]);
  };

  const metrics: MetricTotals = {
    totalIssues: issues.length || 0,
    totalCost: issues.reduce((acc, curr) => acc + (Number(curr.estimated_repair_cost_inr) || 0), 0) || 0,
    highRiskCount: issues.filter(i => {
      const assessment = i.risk_assessment || '';
      return typeof assessment === 'string' && assessment.toLowerCase().includes('high');
    }).length || 0,
  };

  const handleExecute = async (file: File) => {
    try {
      setIsProcessing(true);
      addLog(`Initiating payload transfer: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)}MB)`, 'process');
      
      const base64Full = await toBase64(file);
      const mimeType = file.type;
      const imageBase64 = base64Full.split(',')[1];
      const previewUrl = URL.createObjectURL(file);

      addLog('Uploading telemetry to AI Studio Engine...', 'process');

      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          apiKey: apiKey.trim() || undefined
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process infrastructure asset');
      }

      addLog('Successfully received structural JSON profile from model.', 'success');
      const data = await response.json();
      
      // Simulate map coordinates near Delhi/NCR
      const baseLat = 28.6139;
      const baseLng = 77.2090;
      const simLat = baseLat + (Math.random() - 0.5) * 0.08;
      const simLng = baseLng + (Math.random() - 0.5) * 0.08;

      let cost = 0;
      if (typeof data.estimated_repair_cost_inr === 'string') {
        cost = parseFloat(data.estimated_repair_cost_inr.replace(/[^0-9.]/g, '')) || 0;
      } else if (typeof data.estimated_repair_cost_inr === 'number') {
        cost = data.estimated_repair_cost_inr;
      }

      const riskLevel = data.risk_assessment || 'Low Risk';
      const isHighRisk = typeof riskLevel === 'string' && riskLevel.toLowerCase().includes('high');
      
      const newIssue: AuditIssue = {
        id: Math.random().toString(36).slice(2, 11),
        ...data,
        risk_assessment: riskLevel,
        estimated_repair_cost_inr: cost,
        lat: simLat,
        lng: simLng,
        timestamp: new Date(),
        imagePreviewUrl: previewUrl
      };

      setIssues(prev => [...prev, newIssue]);
      addLog(`Classification: ${data.category || 'Unknown'} - ${data.subcategory || 'General'}`, 'info');
      addLog(`Risk Assessment Profiled: ${riskLevel}`, isHighRisk ? 'error' : 'info');
      setIsProcessing(false);

    } catch (err: any) {
      const errMsg = err.message?.toLowerCase() || '';
      const isQuotaOrKeyError = errMsg.includes('quota') || 
                               errMsg.includes('resource') || 
                               errMsg.includes('exhausted') || 
                               errMsg.includes('key') || 
                               errMsg.includes('429');

      if (isQuotaOrKeyError) {
        addLog('[SYSTEM WARN]: Global Key Quota Reached. Activating Failover Telemetry Simulation...', 'error');
        setTimeout(() => {
          const previewUrl = URL.createObjectURL(file);
          const baseLat = 28.6139;
          const baseLng = 77.2090;
          const simLat = baseLat + (Math.random() - 0.5) * 0.08;
          const simLng = baseLng + (Math.random() - 0.5) * 0.08;

          const mockIssue: AuditIssue = {
            id: Math.random().toString(36).slice(2, 11),
            category: 'Simulated Infrastructure Damage',
            subcategory: 'Structural Degradation',
            dimensions_estimated: '3x2 meters',
            neglect_days: 14,
            estimated_repair_cost_inr: 120500 + Math.floor(Math.random() * 50000),
            risk_assessment: 'High Risk',
            risk_justification: 'Automated simulation detected probable critical failure points in load-bearing assets.',
            lat: simLat,
            lng: simLng,
            timestamp: new Date(),
            imagePreviewUrl: previewUrl
          };

          setIssues(prev => [...prev, mockIssue]);
          addLog(`Classification: ${mockIssue.category} - ${mockIssue.subcategory}`, 'info');
          addLog(`Risk Assessment Profiled: ${mockIssue.risk_assessment}`, 'error');
          addLog('[GAMIFICATION]: Community Leaderboard updated!', 'success');
          addLog('[CITIZEN_ENGAGE]: *New Milestone unlocked: City Watchman!* (+25 EXP)', 'success');
          addLog("[AWARD]: 'Rookie Hero' badge assigned to current user profile!", 'success');
          setIsProcessing(false);
        }, 2000);
        return; // Early return prevents `finally` if I remove it, but actually `finally` always runs. Let's move setIsProcessing(false) out of finally.
      } else {
        addLog(`Pipeline Terminated: ${err.message}`, 'error');
        setIsProcessing(false);
      }
    }
  };

 return (
  <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-6 flex flex-col gap-4 font-sans max-w-[1600px] mx-auto w-full">
    
    {/* 1️⃣ HEADER BANNER */}
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col md:flex-row justify-between items-start md:items-center pb-2 gap-4"
    >
      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Shield className="text-rose-500 w-5 h-5 fill-rose-500 animate-pulse" />
          Community Hero <span className="text-slate-500 font-light text-base md:text-xl">| Proof-of-Fix Engine</span>
        </h1>
        <p className="text-[10px] md:text-[11px] text-slate-400 mt-1 uppercase tracking-wider">Automated infrastructure audit & geospatial civic telemetry tracking</p>
      </div>
    </motion.header>

    {/* MAIN WORKSPACE GRID */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-start w-full overflow-x-hidden border-t border-slate-800/80 pt-4">
      
      {/* 2️⃣ COL 1: Engage & Earn Panel */}
      <motion.aside 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        className="lg:col-span-3 bg-slate-900/30 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 md:p-5 shadow-2xl w-full flex flex-col h-full overflow-hidden"
      >
        <GamificationPanel />
      </motion.aside>

      {/* 3️⃣ COL 2: LEFT SIDEBAR PANEL */}
      <motion.aside 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="lg:col-span-3 bg-slate-900/30 backdrop-blur-md border border-slate-800/80 rounded-2xl p-0 shadow-2xl w-full flex flex-col h-full overflow-hidden"
      >
        <Sidebar apiKey={apiKey} setApiKey={setApiKey} onExecute={handleExecute} isProcessing={isProcessing} />
      </motion.aside>

      {/* COL 3: RIGHT DISPLAY PANEL STREAMS */}
      <main className="lg:col-span-6 flex flex-col gap-4 md:gap-5 w-full">
        
        {/* 3️⃣ METRICS RIBBON LAYER */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="w-full flex-none"
        >
          <MetricsRibbon metrics={metrics} />
        </motion.div>

        {/* 4️⃣ GEOSPATIAL MAP FEED FRAME */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full h-[350px] md:h-[400px] rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl bg-slate-950 group"
        >
          <div className="absolute top-4 right-4 z-[1000] bg-slate-950/85 backdrop-blur-md border border-slate-800 px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-widest text-slate-300 flex items-center gap-2 shadow-xl select-none pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            GEOSPATIAL AI FEED
          </div>
          <MapPanel issues={issues} />
        </motion.div>

        {/* 5️⃣ SYSTEM PROCESSING LOGS CONSOLE */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
        >
          <TerminalLogs logs={logs} />
        </motion.div>

      </main>
    </div>
  </div>
);
}
