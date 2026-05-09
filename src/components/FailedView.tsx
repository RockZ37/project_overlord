"use client";

import { FC } from "react";
import { AlertCircle } from "lucide-react";

interface FailedViewProps {
  errorCode: string;
  errorMessage: string;
  onRetry: () => void;
  onReset: () => void;
}

export const FailedView: FC<FailedViewProps> = ({ errorCode, errorMessage, onRetry, onReset }) => {
  return (
    <div className="w-full max-w-md animate-in zoom-in-95 fade-in duration-500">
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 border border-red-500/40 rounded-3xl p-8 text-center shadow-2xl shadow-red-500/20">
        
        {/* Error Icon with Glow and Animation */}
        <div className="w-24 h-24 bg-gradient-to-br from-red-500/20 to-orange-500/10 text-red-400 rounded-full flex items-center justify-center mx-auto border border-red-500/50 mb-8 shadow-[0_0_30px_rgba(239,68,68,0.3)] relative">
          <div className="absolute inset-0 bg-red-500/10 rounded-full animate-pulse" />
          <AlertCircle size={48} className="relative z-10" />
        </div>
        
        <div className="space-y-4 mb-10 animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '200ms' }}>
          <h2 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-red-300 via-white to-orange-300">
            Transaction Failed
          </h2>
          <p className="text-zinc-300 text-base leading-relaxed px-2 font-medium">
            {errorMessage}
          </p>
        </div>

        {/* Error Details */}
        <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-500/20 rounded-2xl p-4 mb-8 backdrop-blur-sm">
          <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold block mb-2">Error Code</span>
          <code className="text-sm text-red-400 font-mono font-bold">{errorCode}</code>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-black/40 border border-zinc-800/50 rounded-lg p-3 backdrop-blur-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Status</p>
            <p className="text-sm font-bold text-red-400">Failed</p>
          </div>
          <div className="bg-black/40 border border-zinc-800/50 rounded-lg p-3 backdrop-blur-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Action</p>
            <p className="text-sm font-bold text-orange-400">Retry Required</p>
          </div>
        </div>

        <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '300ms' }}>
          <button 
            onClick={onRetry}
            className="block w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-red-500/30 uppercase text-sm tracking-wide"
          >
            ↻ Retry Transaction
          </button>
          <button
            onClick={onReset}
            className="w-full py-3 text-zinc-300 hover:text-white text-sm font-bold transition-colors border border-zinc-800/50 hover:border-zinc-700/50 rounded-xl backdrop-blur-sm hover:bg-zinc-900/30"
          >
            ← Start New Bridge
          </button>
        </div>
      </div>
    </div>
  );
};
