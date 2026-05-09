"use client";

import { FC } from "react";

interface RouteProps {
  fromChain: string;
  toChain: string;
  amount: string;
  token: string;
  fee: string;
  eta: string;
  onConfirm: () => void;
  onBack: () => void;
}

export const RouteCard: FC<RouteProps> = ({ fromChain, toChain, amount, token, fee, eta, onConfirm, onBack }) => {
  return (
    <div className="w-full max-w-md bg-gradient-to-br from-zinc-900/80 to-zinc-950/60 border border-purple-500/30 rounded-2xl p-6 space-y-4 shadow-2xl shadow-purple-500/10 animate-in fade-in slide-in-from-bottom-4 backdrop-blur-sm hover:border-purple-500/50 transition-all">
      <div className="flex justify-between items-center text-sm">
        <span className="inline-flex items-center gap-2 text-zinc-300">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Route Optimized
        </span>
        <span className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold text-green-400">✓ Best Rate</span>
      </div>

      <div className="flex items-center justify-between py-3">
        <div className="text-center flex-1">
          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">From</p>
          <p className="font-black text-lg mt-1 bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">{fromChain}</p>
        </div>
        <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mx-4 relative">
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-zinc-950 px-2">
              <div className="w-5 h-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-xs">→</div>
            </div>
        </div>
        <div className="text-center flex-1">
          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">To</p>
          <p className="font-black text-lg mt-1 bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">{toChain}</p>
        </div>
      </div>

      <div className="space-y-2 bg-gradient-to-br from-black/60 to-black/20 p-4 rounded-xl border border-zinc-800/50 backdrop-blur-sm">
        <div className="flex justify-between text-sm items-center pb-2 border-b border-zinc-800/30">
          <span className="text-zinc-400 font-medium">You Receive</span>
          <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">{amount} <span className="text-green-400">{token}</span></span>
        </div>
        <div className="flex justify-between text-sm items-center pb-2 border-b border-zinc-800/30">
          <span className="text-zinc-400 font-medium">Est. Network Fee</span>
          <span className="font-bold text-orange-300 bg-orange-500/10 px-2 py-1 rounded">{fee}</span>
        </div>
        <div className="flex justify-between text-sm items-center">
          <span className="text-zinc-400 font-medium">Estimated Time</span>
          <span className="font-bold text-cyan-300 bg-cyan-500/10 px-2 py-1 rounded">⚡ {eta}</span>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <button 
          onClick={onConfirm}
          className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500 text-white font-black py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-purple-500/30 tracking-wide uppercase text-sm"
        >
          ✓ Confirm & Bridge
        </button>
        <button 
          onClick={onBack}
          className="w-full bg-zinc-800/50 hover:bg-zinc-700/50 text-zinc-300 hover:text-white font-semibold py-2 rounded-xl transition-all border border-zinc-700/50 hover:border-zinc-600/50 text-sm"
        >
          ← Back
        </button>
      </div>
    </div>
  );
};