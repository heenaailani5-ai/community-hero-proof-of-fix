import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

export interface LogEntry {
  id: string;
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'warn' | 'error' | 'process';
}

interface TerminalLogsProps {
  logs: LogEntry[];
}

export function TerminalLogs({ logs }: TerminalLogsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const formatMessage = (msg: string, type: string) => {
    if (msg.includes('[GAMIFICATION]')) {
      return (
        <span>
          <span className="text-emerald-400 font-bold">[GAMIFICATION]</span>
          <span className="text-slate-400">{msg.split('[GAMIFICATION]')[1]}</span>
        </span>
      );
    }
    if (msg.includes('[CITIZEN_ENGAGE]')) {
      return (
        <span>
          <span className="text-amber-400 font-bold">[CITIZEN_ENGAGE]</span>
          <span className="text-slate-400">{msg.split('[CITIZEN_ENGAGE]')[1]}</span>
        </span>
      );
    }
    if (msg.includes('[AWARD]')) {
      return (
        <span>
          <span className="text-purple-400 font-bold">[AWARD]</span>
          <span className="text-slate-400">{msg.split('[AWARD]')[1]}</span>
        </span>
      );
    }
    if (type === 'error' && msg.includes('[SYSTEM WARN]')) {
       return <span className="text-rose-500 font-bold">{msg}</span>;
    }

    return <span className="text-slate-400">{msg}</span>;
  };

  return (
    <div className="w-full h-full bg-[#07090e] flex flex-col">
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-400 text-xs font-mono font-medium">
          <Terminal className="w-4 h-4" />
          SYSTEM_TERM_V3.1
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto font-mono text-[11px] sm:text-xs leading-relaxed space-y-1.5"
      >
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">Waiting for pipeline events...</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex gap-3 hover:bg-slate-800/30 px-1 rounded transition-colors break-words">
              <span className="text-slate-600 shrink-0 select-none">
                {new Date(log.timestamp).toISOString().split('T')[1].slice(0, -1)}
              </span>
              <span className="flex-1">
                {log.type === 'process' ? '> ' : ''}{formatMessage(log.message, log.type)}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
