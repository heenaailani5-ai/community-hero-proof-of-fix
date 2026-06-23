import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Zap, LockKeyhole } from 'lucide-react';

interface SidebarProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  onExecute: (file: File) => void;
  isProcessing: boolean;
}

export function Sidebar({ apiKey, setApiKey, onExecute, isProcessing }: SidebarProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleExecute = () => {
    if (selectedFile && !isProcessing) {
      onExecute(selectedFile);
    }
  };

  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <div className="bg-transparent p-6 flex flex-col h-full overflow-y-auto select-none">
      {/* Engine Title Section with Breathing Glow */}
      <div className="mb-8 group">
        <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2 tracking-tight">
          <Zap className="text-blue-500 w-5 h-5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Proof-of-Fix Engine
          </span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Upload imagery to automatically audit and classify civic structural damage.
        </p>
      </div>

      {/* Key Input Section with Status Indication */}
      <div className="mb-6 space-y-3">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <LockKeyhole className={`w-3.5 h-3.5 transition-colors ${apiKey ? 'text-emerald-400' : 'text-slate-500'}`} />
          AI Studio Key Gate
        </label>
        <div className="relative">
          <input
            type="password"
            placeholder="Paste Gemini API Key..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className={`w-full bg-slate-950/80 border rounded-lg px-4 py-2.5 text-sm font-mono transition-all duration-300 outline-none
              ${apiKey 
                ? 'border-emerald-500/40 text-emerald-400 focus:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)]' 
                : 'border-slate-800 text-white focus:border-blue-500/60 focus:shadow-[0_0_15px_rgba(59,130,246,0.05)]'
              }`}
          />
          {apiKey && (
            <div className="absolute right-3 top-3 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
          )}
        </div>
        <p className="text-[11px] font-mono text-slate-500 tracking-tight">Bypasses default server key layer.</p>
      </div>

      {/* Main Micro-Interactive Dropzone Layer */}
      <div className="mb-6 flex-1 flex flex-col">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Civic Asset Image</label>
        
        <div 
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className={`group relative border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 cursor-pointer min-h-[180px] h-56 transition-all duration-500 ease-out overflow-hidden mb-4
            ${previewUrl 
              ? 'border-slate-800 bg-slate-950/40 shadow-[0_4px_24px_rgba(0,0,0,0.4)]' 
              : 'border-slate-800/80 bg-slate-950/20 hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)] after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-blue-500/10 after:to-transparent after:translate-x-[-100%] hover:after:animate-shimmer'
            }
          `}
        >
          <input 
            type="file" 
            accept="image/*,video/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          
          {previewUrl && isVideo ? (
            <video src={previewUrl} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover rounded-xl" />
          ) : previewUrl ? (
            <img src={previewUrl} className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-90 transition-transform duration-700 group-hover:scale-102" alt="Preview" />
          ) : (
            <div className="text-center z-10 transition-transform duration-500 group-hover:translate-y-[-2px]">
              <UploadCloud className="w-9 h-9 text-slate-500 mx-auto mb-3 transition-colors duration-300 group-hover:text-blue-400" />
              <p className="text-slate-300 font-semibold text-xs tracking-wide uppercase">Click or Drag Image/Video</p>
              <p className="text-slate-500 font-mono text-[10px] mt-1.5">JPEG, PNG, MP4 max 10MB</p>
            </div>
          )}

          {/* Holographic Overlap Mask */}
          {previewUrl && (
            <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl backdrop-blur-sm z-20">
              <div className="flex items-center gap-2 text-white font-semibold text-xs bg-slate-900 border border-slate-700 px-3 py-2 rounded-lg shadow-xl tracking-wider uppercase">
                <ImageIcon className="w-3.5 h-3.5 text-blue-400 animate-pulse" /> Replace Asset
              </div>
            </div>
          )}
        </div>

        {/* Cyber Mechanical Execution Trigger Button */}
        <button
          onClick={handleExecute}
          disabled={!selectedFile || isProcessing}
          className={`w-full py-3.5 px-4 mt-auto rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 border
            ${isProcessing || !selectedFile 
              ? 'bg-slate-900/50 text-slate-600 border-slate-800/80 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-transparent shadow-[0_0_25px_rgba(99,102,241,0.35)] hover:scale-[1.01] active:scale-[0.99]'
            }`}
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 border-2 border-slate-400 border-t-blue-400 rounded-full animate-spin" />
              <span className="font-mono text-blue-400 tracking-normal animate-pulse">Running Spatial Engine...</span>
            </>
          ) : (
            <>
              <Zap className={`w-4 h-4 transition-transform duration-300 ${selectedFile ? 'text-amber-400 animate-bounce' : 'text-slate-400'}`} />
              {isVideo ? 'Process Video Telemetry stream' : 'Execute AI Audit Pipeline'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}