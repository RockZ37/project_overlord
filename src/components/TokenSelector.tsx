"use client";

import { FC, useState } from "react";
import { ChevronDown } from "lucide-react";

interface TokenSelectorProps {
  label: string;
  selected: string;
  onSelect: (token: string) => void;
  disabled?: boolean;
}

const TOKENS = [
  { symbol: "USDC", name: "USD Coin", icon: "💵" },
  { symbol: "SOL", name: "Solana", icon: "◎" },
  { symbol: "USDT", name: "Tether", icon: "₮" },
  { symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { symbol: "BTC", name: "Bitcoin", icon: "฿" },
  { symbol: "RAY", name: "Raydium", icon: "☀️" },
];

export const TokenSelector: FC<TokenSelectorProps> = ({ label, selected, onSelect, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedToken = TOKENS.find((t) => t.symbol === selected);

  return (
    <div className="relative">
      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
        {label}
      </label>

      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="w-full bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-2xl px-5 py-4 flex items-center justify-between hover:border-purple-500/60 disabled:opacity-50 disabled:cursor-not-allowed transition-all group"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{selectedToken?.icon}</span>
          <div className="text-left">
            <div className="font-bold text-white">{selectedToken?.symbol}</div>
            <div className="text-xs text-zinc-400">{selectedToken?.name}</div>
          </div>
        </div>
        <ChevronDown
          size={20}
          className={`text-purple-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-gradient-to-br from-slate-900 to-slate-950 border border-purple-500/20 rounded-2xl shadow-2xl shadow-purple-500/10 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 space-y-1 max-h-72 overflow-y-auto">
            {TOKENS.map((token) => (
              <button
                key={token.symbol}
                onClick={() => {
                  onSelect(token.symbol);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                  selectedToken?.symbol === token.symbol
                    ? "bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/50"
                    : "hover:bg-white/5 border border-transparent"
                }`}
              >
                <span className="text-2xl">{token.icon}</span>
                <div className="text-left">
                  <div className="font-bold text-white">{token.symbol}</div>
                  <div className="text-xs text-zinc-400">{token.name}</div>
                </div>
                {selectedToken?.symbol === token.symbol && (
                  <span className="ml-auto text-purple-400 font-bold">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
