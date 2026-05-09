"use client";

import { FC } from "react";
import { X } from "lucide-react";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWallet: (wallet: string) => void;
}

const WALLETS = [
  { id: "phantom", name: "Phantom", icon: "👻", color: "from-purple-600 to-blue-600" },
  { id: "solflare", name: "Solflare", icon: "⚡", color: "from-amber-500 to-orange-600" },
  { id: "ledger", name: "Ledger", icon: "🔐", color: "from-blue-600 to-cyan-600" },
  { id: "magic-eden", name: "Magic Eden", icon: "✨", color: "from-pink-600 to-rose-600" },
];

export const WalletModal: FC<WalletModalProps> = ({ isOpen, onClose, onSelectWallet }) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-950 border border-purple-500/20 rounded-3xl p-8 shadow-2xl shadow-purple-500/20 animate-in zoom-in-95 fade-in duration-300">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                Connect Wallet
              </h2>
              <p className="text-sm text-zinc-400 mt-2">Select your Solana wallet to bridge assets</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X size={24} className="text-zinc-400" />
            </button>
          </div>

          {/* Wallet Grid */}
          <div className="space-y-3">
            {WALLETS.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => {
                  onSelectWallet(wallet.name);
                  onClose();
                }}
                className={`w-full group relative bg-gradient-to-r ${wallet.color} p-0.5 rounded-2xl hover:shadow-lg hover:shadow-purple-500/20 transition-all`}
              >
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl px-6 py-5 flex items-center justify-between group-hover:from-slate-800 group-hover:to-slate-900 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{wallet.icon}</div>
                    <div className="text-left">
                      <div className="font-bold text-white text-lg">{wallet.name}</div>
                      <div className="text-xs text-zinc-400">Web-based wallet</div>
                    </div>
                  </div>
                  <div className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">→</div>
                </div>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-zinc-800/50">
            <p className="text-xs text-zinc-500 text-center">
              Don't have a wallet?{" "}
              <a
                href="https://phantom.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 transition-colors font-semibold"
              >
                Download Phantom
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
