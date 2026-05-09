"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export const SuccessView = ({ txHash, onReset }: { txHash: string; onReset: () => void }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(txHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-md animate-in zoom-in-95 fade-in duration-500">
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-950 border border-green-500/40 rounded-3xl p-8 text-center shadow-2xl shadow-green-500/20">
        
        {/* Success Icon with Glow and Animation */}
        <div className="w-24 h-24 bg-gradient-to-br from-green-500/20 to-emerald-500/10 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/50 mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)] relative">
          <div className="absolute inset-0 bg-green-500/10 rounded-full animate-pulse" />
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 animate-in zoom-in-50 fill-mode-both" style={{ animationDelay: '200ms' }}>
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        
        <div className="space-y-3 mb-8 animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '300ms' }}>
          <h2 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-300 via-white to-cyan-300">
            Passage Secured
          </h2>
          <p className="text-zinc-300 text-base leading-relaxed font-medium">
            Your assets have successfully crossed the void. Transaction confirmed.
          </p>
        </div>

        {/* Transaction Hash Badge with Copy Button */}
        <div className="bg-gradient-to-r from-black/60 to-black/30 border border-zinc-800/50 rounded-2xl p-4 mb-6 backdrop-blur-sm group hover:border-green-500/30 transition-all">
          <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold block mb-3">Transaction Hash</span>
          <div className="flex items-center gap-2">
            <code className="text-xs text-cyan-400 font-mono flex-1 truncate font-bold">{txHash}</code>
            <button
              onClick={handleCopy}
              className="p-2 hover:bg-white/10 rounded-lg transition-all flex-shrink-0"
              title="Copy transaction hash"
            >
              {copied ? (
                <Check size={18} className="text-green-400" />
              ) : (
                <Copy size={18} className="text-zinc-400 group-hover:text-white" />
              )}
            </button>
          </div>
          {copied && (
            <div className="text-xs text-green-400 font-semibold mt-2 animate-in fade-in">
              ✓ Copied to clipboard
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-black/40 border border-zinc-800/50 rounded-lg p-3 backdrop-blur-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Status</p>
            <p className="text-sm font-bold text-green-400">Confirmed</p>
          </div>
          <div className="bg-black/40 border border-zinc-800/50 rounded-lg p-3 backdrop-blur-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Speed</p>
            <p className="text-sm font-bold text-cyan-400">Optimized</p>
          </div>
        </div>

        <div className="space-y-3 animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: '400ms' }}>
          <a 
            href={`https://solscan.io/tx/${txHash}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-green-500/30 uppercase text-sm tracking-wide"
          >
            → View on Solscan
          </a>
          <button 
            onClick={onReset}
            className="w-full py-3 text-zinc-300 hover:text-white text-sm font-bold transition-colors border border-zinc-800/50 hover:border-zinc-700/50 rounded-xl backdrop-blur-sm hover:bg-zinc-900/30"
          >
            ↻ Start Another Bridge
          </button>
        </div>
      </div>
    </div>
  );
};
