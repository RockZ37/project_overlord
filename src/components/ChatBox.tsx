"use client";
import { useState } from "react";
import { Send, User, Bot, AlertCircle } from "lucide-react";

export default function ChatBox({ onSendComplete }: { onSendComplete?: () => void }) {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Welcome. I am Overlord. What assets would you like to move to Solana today? Describe the amount, token, and destination chain." }
  ]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const validateInput = (text: string): boolean => {
    const amountMatch = text.match(/(\d+(?:\.\d+)?)\s*(USDC|SOL|USDT|ETH|BTC|RAY)?/i);
    if (!amountMatch) {
      setError("Please include an amount (e.g., '10 USDC')");
      return false;
    }
    const amount = parseFloat(amountMatch[1]);
    if (isNaN(amount) || amount <= 0) {
      setError("Amount must be greater than 0");
      return false;
    }
    if (amount > 1000000) {
      setError("Amount exceeds maximum limit");
      return false;
    }
    return true;
  };

  const handleSend = () => {
    setError("");
    if (!input.trim()) {
      setError("Please describe your transfer intent");
      return;
    }
    
    if (!validateInput(input)) {
      return;
    }
    
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [...prev, { 
        role: "ai", 
        text: `Perfect! Analyzing: "${input}"... Finding the best cross-chain route.` 
      }]);
      // Trigger parent callback after AI responds
      if (onSendComplete) {
        setTimeout(() => onSendComplete(), 800);
      }
    }, 1000);
  };

  return (
    <div className="w-full flex flex-col h-[30vh] sm:h-[32vh] md:h-[34vh] max-h-[36vh] bg-gradient-to-b from-slate-800/40 to-slate-900/40 rounded-2xl border border-purple-500/20 overflow-hidden shadow-xl backdrop-blur-sm hover:border-purple-500/40 transition-all overlord-card-shadow">
      {/* Conversation History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2`}>
            <div className={`flex items-start gap-3 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`p-2 rounded-lg flex-shrink-0 ${msg.role === "ai" ? "bg-gradient-to-br from-purple-600 to-cyan-600" : "bg-slate-700"}`}>
                {msg.role === "ai" ? <Bot size={16} className="text-white" /> : <User size={16} className="text-zinc-300" />}
              </div>
              <div className={`px-4 py-2 rounded-2xl max-w-xs lg:max-w-md text-sm leading-relaxed font-medium ${
                msg.role === "user" 
                  ? "bg-gradient-to-r from-purple-600/80 to-cyan-600/80 text-white shadow-lg shadow-purple-500/20" 
                  : "bg-slate-700/60 border border-purple-500/30 text-zinc-100 backdrop-blur-sm"
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="px-4 py-2 bg-red-500/10 border-t border-red-500/20 flex items-center gap-2 animate-in slide-in-from-top">
          <AlertCircle size={16} className="text-red-400" />
          <span className="text-xs text-red-400 font-semibold">{error}</span>
        </div>
      )}

      {/* User Input Area */}
      <div className="p-3 bg-gradient-to-t from-slate-950/80 to-slate-900/50 border-t border-purple-500/20 backdrop-blur-sm">
        <div className="relative flex items-center group">
          <input 
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="E.g., 'Send 10 USDC to Solana'"
            className="w-full bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-purple-500/30 rounded-full py-3 px-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/60 focus:border-transparent transition-all group-hover:border-purple-500/50 backdrop-blur-sm text-zinc-100 placeholder-zinc-500"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="absolute right-1.5 p-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full hover:from-purple-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-purple-500/30"
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
