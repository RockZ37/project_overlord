"use client";

import { FC, ReactNode, useMemo, ComponentType, Suspense, useState, useEffect } from "react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";

// Fixes the "require() is forbidden" error
import '@solana/wallet-adapter-react-ui/styles.css';

// Fallback component if wallet provider fails
const WalletFallback: FC<{ children: ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

export const SolanaProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(() => clusterApiUrl(network), []);
  const wallets = useMemo(() => [], []);

  useEffect(() => {
    setIsReady(true);
  }, []);

  // Don't render anything until hydration is complete
  if (!isReady) {
    return <>{children}</>;
  }

  try {

    // Fixes the "Unexpected any" error by defining a proper type
    const ModalProvider = WalletModalProvider as ComponentType<{ children: ReactNode }>;

    return (
      <Suspense fallback={<>{children}</>}>
        <ConnectionProvider endpoint={endpoint}>
          <WalletProvider wallets={wallets} autoConnect={false}>
            <ModalProvider>
              {children}
            </ModalProvider>
          </WalletProvider>
        </ConnectionProvider>
      </Suspense>
    );
  } catch (error) {
    console.error("Solana Provider Error:", error);
    // Fallback to rendering children without wallet provider
    return <WalletFallback>{children}</WalletFallback>;
  }
};