"use client";

import { FC } from "react";

interface StepperProps {
  step: "approving" | "bridging" | "completed";
}

export const StatusStepper: FC<StepperProps> = ({ step }) => {
  const steps = [
    { id: "approving", label: "Wallet Approval", icon: "🔐" },
    { id: "bridging", label: "Cross-Chain Transit", icon: "🌉" },
    { id: "completed", label: "Settled", icon: "✨" },
  ];

  return (
    <div className="w-full max-w-md space-y-8 py-4">
      {steps.map((s, idx) => {
        const isPast = steps.findIndex(x => x.id === step) > idx;
        const isCurrent = s.id === step;

        return (
          <div key={s.id} className="flex items-center gap-4 animate-in fade-in">
            <div className={`relative w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold border-2 transition-all transform ${
              isPast 
                ? "bg-gradient-to-r from-green-500 to-emerald-500 border-green-500 text-white scale-100" 
                : isCurrent 
                ? "border-purple-500 text-purple-400 animate-pulse scale-110 shadow-lg shadow-purple-500/50" 
                : "border-zinc-700 text-zinc-600"
            }`}>
              {isPast ? "✓" : isCurrent ? s.icon : idx + 1}
            </div>
            <div className="flex-1">
              <p className={`font-bold text-sm transition-all ${
                isCurrent 
                  ? "text-white text-base" 
                  : isPast 
                  ? "text-green-400" 
                  : "text-zinc-500"
              }`}>
                {s.label}
              </p>
              {isCurrent && (
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                  <span className="text-xs text-purple-300 font-semibold uppercase tracking-widest">In Progress...</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};