"use client";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import "../styles/wallet-gate.css";
import ConfirmSeedPhrase from "./ConfirmSeedPhrase";
import ImportWallet from "./ImportWallet";
import CreateWallet from "./CreateWallet";

export default function ConnectWalletComponent() {
  const [activeTab, setActiveTab] = useState<"import" | "create">("import");
  const [isConfirming, setIsConfirming] = useState(false);

  if (isConfirming) {
    return <ConfirmSeedPhrase onBack={() => setIsConfirming(false)} />;
  }

  return (
    <div className="connect-wallet-container">
      <div className="connect-wallet-header">
        <h1>Connect your Solana wallet</h1>
        <p>Import an existing wallet or create a new one to start campaigns and contribute SOL.</p>
        <div className="wallet-gate-note">
          <ShieldCheck size={16} />
          <span>
            FundsU is non-custodial: your seed phrase never leaves this device and
            we can never recover it for you. This build runs on Solana Devnet.
          </span>
        </div>
      </div>
      <div className="wallet-options-tabs" role="tablist">
        <button role="tab" aria-selected={activeTab === "import"} className={`tab-button ${activeTab === "import" ? "active" : ""}`} onClick={() => setActiveTab("import")}>
          Import Wallet
        </button>
        <button role="tab" aria-selected={activeTab === "create"} className={`tab-button ${activeTab === "create" ? "active" : ""}`} onClick={() => setActiveTab("create")}>
          Create New Wallet
        </button>
      </div>
      <div className="wallet-options-content">
        {activeTab === "import" ? (
          <ImportWallet onConfirm={() => setIsConfirming(true)} />
        ) : (
          <CreateWallet onConfirm={() => setIsConfirming(true)} />
        )}
      </div>
    </div>
  );
}
