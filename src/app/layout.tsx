"use client"; // This MUST be the very first line

import dynamic from "next/dynamic";
import { SolanaProvider } from "../components/SolanaProvider";
import "./globals.css";
import { Suspense, useEffect, useState } from "react";

const WalletMultiButton = dynamic(
  () => import("@solana/wallet-adapter-react-ui").then((mod) => mod.WalletMultiButton),
  { ssr: false }
);

const WalletButton = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="text-xs text-zinc-500">Loading wallet...</div>;
  }

  return <WalletMultiButton />;
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <SolanaProvider>
          {/* Header Area */}
          <header className="flex justify-between items-center p-4 bg-black border-b border-zinc-800">
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              PROJECT OVERLORD
            </h1>
            <Suspense fallback={<div className="text-xs text-zinc-500">Loading...</div>}>
              <WalletButton />
            </Suspense>
          </header>

          {/* Main Content */}
          <main className="flex-1 min-h-0">{children}</main>
        </SolanaProvider>
      </body>
    </html>
  );
}