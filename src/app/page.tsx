"use client";

import { useState } from "react";
import ChatBox from "../components/ChatBox";
import { RouteCard } from "../components/RouteCard";
import { StatusStepper } from "../components/StatusStepper";
import { SuccessView } from "../components/SuccessView";
import { FailedView } from "../components/FailedView";
import { WalletModal } from "../components/WalletModal";
import { TokenSelector } from "../components/TokenSelector";

export default function Home() {
  const [view, setView] = useState<"chat" | "quote" | "processing" | "success" | "failed">("chat");
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [fromToken, setFromToken] = useState("USDC");
  const [toToken, setToToken] = useState("SOL");
  const [failureCode, setFailureCode] = useState("TX_REJECTED");
  const [failureMessage, setFailureMessage] = useState("User rejected the transaction in their wallet.");

  const handleSendMessage = () => {
    setView("quote");
  };

  const startBridge = () => {
    setView("processing");
    // Randomly decide success or failure for demo purposes
    const willSucceed = Math.random() > 0.3;
    setTimeout(() => {
      if (willSucceed) {
        setView("success");
      } else {
        const codes = ["TX_REJECTED", "INSUFFICIENT_FUNDS", "ROUTE_FAILED", "NETWORK_ERROR"];
        const messages = [
          "User rejected the transaction in their wallet.",
          "Insufficient balance to complete the transfer.",
          "No viable route found for this transfer.",
          "Network connection failed. Please try again."
        ];
        const idx = Math.floor(Math.random() * codes.length);
        setFailureCode(codes[idx]);
        setFailureMessage(messages[idx]);
        setView("failed");
      }
    }, 5000);
  };

  const handleBack = () => {
    setView("chat");
  };

  const handleRetry = () => {
    startBridge();
  };

  return (
    <main className="relative flex flex-col items-center flex-1 min-h-0 max-h-full bg-gradient-to-b from-black via-purple-950/20 to-black text-white px-3 py-3 overflow-hidden">
      {/* Animated Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute top-32 right-1/4 w-80 h-80 bg-blue-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/3 w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full flex flex-col items-center h-full max-h-[calc(100vh-1.5rem)]">
        
        {/* Header Section */}
        <div className="w-full max-w-7xl mb-4 space-y-3">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="inline-block">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-blue-400">
                PROJECT OVERLORD
              </h1>
              <div className="h-1 w-24 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 mx-auto mt-2 rounded-full" />
            </div>
            <p className="text-zinc-400 text-base font-light tracking-wide max-w-lg">
              Cross-chain asset bridging through natural language intent
            </p>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center gap-2">
            <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest text-zinc-300 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              NETWORK ACTIVE
            </div>
            <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest text-zinc-300 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
              SOLANA READY
            </div>
          </div>
        </div>

        {/* Main Content Area with Dynamic Views */}
        <div className="w-full max-w-5xl flex-1 min-h-0 overflow-hidden">
          {/* 1. CHAT VIEW */}
          {view === "chat" && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 h-full min-h-0 overflow-hidden">
              <div className="flex flex-col h-full min-h-0 space-y-3">
                {/* Welcome Message */}
                <div className="text-center space-y-2 mb-6">
                  <h2 className="text-3xl font-black tracking-tight">Bridge with Intent</h2>
                  <p className="text-zinc-400 text-base">Describe your cross-chain transfer naturally</p>
                </div>

                {/* Chat Box Component */}
                <ChatBox onSendComplete={() => setView("quote")} />

                {/* Features Grid */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2 backdrop-blur-sm hover:border-purple-500/50 transition-colors group">
                    <div className="text-xl mb-1 group-hover:scale-110 transition-transform">🔒</div>
                    <p className="text-xs text-zinc-400 font-medium">Non-Custodial</p>
                    <p className="text-xs text-zinc-500">Full control always</p>
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2 backdrop-blur-sm hover:border-blue-500/50 transition-colors group">
                    <div className="text-xl mb-1 group-hover:scale-110 transition-transform">⚡</div>
                    <p className="text-xs text-zinc-400 font-medium">Optimized Rates</p>
                    <p className="text-xs text-zinc-500">Best execution</p>
                  </div>
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2 backdrop-blur-sm hover:border-cyan-500/50 transition-colors group">
                    <div className="text-xl mb-1 group-hover:scale-110 transition-transform">🌐</div>
                    <p className="text-xs text-zinc-400 font-medium">Multi-Chain</p>
                    <p className="text-xs text-zinc-500">Any to any</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. QUOTE VIEW */}
          {view === "quote" && (
            <div className="animate-in zoom-in-95 fade-in duration-500 h-full overflow-y-auto">
              <div className="space-y-4 min-h-0">
                <div className="text-center mb-4">
                  <h2 className="text-2xl font-black tracking-tight mb-1">Review Route</h2>
                  <p className="text-zinc-400 text-sm">Confirm your transfer details or select different tokens</p>
                </div>
                
                {/* Token Selectors */}
                <div className="grid grid-cols-2 gap-3 bg-slate-900/30 border border-purple-500/20 rounded-2xl p-4">
                  <TokenSelector 
                    label="From" 
                    selected={fromToken} 
                    onSelect={setFromToken} 
                  />
                  <TokenSelector 
                    label="To" 
                    selected={toToken} 
                    onSelect={setToToken} 
                  />
                </div>

                {/* Wallet Connection Button */}
                {!selectedWallet && (
                  <button
                    onClick={() => setWalletModalOpen(true)}
                    className="w-full bg-gradient-to-r from-purple-600/40 to-cyan-600/40 border border-purple-500/50 hover:border-purple-500/80 rounded-2xl px-6 py-4 text-white font-bold transition-all hover:from-purple-600/60 hover:to-cyan-600/60"
                  >
                    👛 {selectedWallet ? `Connected: ${selectedWallet}` : "Connect Wallet to Continue"}
                  </button>
                )}

                {selectedWallet && (
                  <div className="bg-gradient-to-r from-green-600/10 to-emerald-600/10 border border-green-500/30 rounded-2xl px-6 py-3 text-center">
                    <p className="text-sm text-green-300 font-semibold">✓ Connected to {selectedWallet}</p>
                  </div>
                )}

                {/* Route Card */}
                <RouteCard 
                  fromChain={fromToken}
                  toChain={toToken}
                  amount="10.00"
                  token={fromToken}
                  fee="$1.20"
                  eta="~3 mins"
                  onConfirm={selectedWallet ? startBridge : () => setWalletModalOpen(true)}
                  onBack={handleBack} 
                />

                {/* Additional Info Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-xs text-zinc-500 uppercase mb-1 font-bold">Exchange Rate</p>
                    <p className="text-sm font-bold text-white">1 {fromToken} = 0.998 {toToken}</p>
                  </div>
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-xs text-zinc-500 uppercase mb-1 font-bold">Slippage</p>
                    <p className="text-sm font-bold text-green-400">&lt; 0.1%</p>
                  </div>
                </div>

                <button 
                  onClick={handleBack}
                  className="w-full py-2 text-zinc-400 hover:text-white text-sm font-bold uppercase tracking-widest transition-all border border-transparent hover:border-zinc-700 rounded-lg backdrop-blur-sm"
                >
                  ← Modify Transfer
                </button>
              </div>
            </div>
          )}

          {/* 3. PROCESSING VIEW */}
          {view === "processing" && (
            <div className="animate-in fade-in duration-500">
              <div className="space-y-8 text-center">
                {/* Processing Header */}
                <div className="space-y-3">
                  <div className="inline-block">
                    <div className="text-5xl mb-3">⚙️</div>
                    <h3 className="text-3xl font-black italic tracking-tighter">EXECUTING PASSAGE</h3>
                  </div>
                  <p className="text-zinc-400 text-sm animate-pulse font-medium">Orchestrating cross-chain settlement...</p>
                </div>

                {/* Status Stepper */}
                <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
                  <StatusStepper step="bridging" />
                </div>

                {/* Live Updates */}
                <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-xs text-zinc-300 font-mono">
                    <span className="text-cyan-400">▶</span> Obtaining quote from aggregator...
                  </p>
                  <p className="text-xs text-zinc-400 font-mono mt-1">
                    <span className="text-cyan-400">▶</span> Waiting block confirmation...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 4. SUCCESS VIEW */}
          {view === "success" && (
            <div className="animate-in zoom-in-95 fade-in duration-500">
              <SuccessView 
                txHash="5fGtA...2sWxP9" 
                onReset={() => setView("chat")} 
              />
            </div>
          )}

          {/* 5. FAILED VIEW */}
          {view === "failed" && (
            <div className="animate-in zoom-in-95 fade-in duration-500">
              <FailedView 
                errorCode={failureCode}
                errorMessage={failureMessage}
                onRetry={handleRetry}
                onReset={() => setView("chat")} 
              />
            </div>
          )}
        </div>

        {/* Wallet Modal */}
        <WalletModal
          isOpen={walletModalOpen}
          onClose={() => setWalletModalOpen(false)}
          onSelectWallet={(wallet) => setSelectedWallet(wallet)}
        />

        {/* Footer */}
        <footer className="w-full max-w-7xl mt-8 pt-6 border-t border-zinc-800/50 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] text-zinc-600 font-bold uppercase tracking-[0.15em]">
          <div className="flex items-center gap-3">
            <span>Project Overlord v0.1.0</span>
            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
            <span>Solana Cross-Chain Protocol</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-zinc-400 transition-colors">Docs</a>
            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
            <a href="#" className="hover:text-zinc-400 transition-colors">GitHub</a>
            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
            <a href="#" className="hover:text-zinc-400 transition-colors">Status</a>
          </div>
        </footer>
      </div>
    </main>
  );
}