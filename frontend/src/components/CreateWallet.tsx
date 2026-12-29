"use client";
import { useState } from "react";
import { AlertTriangle, Copy, Download, Eye, EyeOff, KeyRound } from "lucide-react";
import "../styles/wallet-gate.css";
import { useWalletGeneration } from "@/context/WalletGenerationContext";

export default function CreateWallet({ onConfirm }: { onConfirm: () => void }) {
  const [isCopied, setIsCopied] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [understood, setUnderstood] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const { seedPhrase, generateNewSeedPhrase } = useWalletGeneration();
  const generated = seedPhrase.length === 12;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(seedPhrase.join(" "));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const downloadSeedPhrase = () => {
    const data = {
      source: "solana-wallet-app",
      seedPhrase,
      date: new Date().toISOString(),
      warning: "Never share this file with anyone. Anyone with your seed phrase can access your funds.",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `solana-wallet-backup-${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setHasSaved(true);
  };

  return (
    <div className="create-wallet">
      <div className="warning-banner">
        <h3><AlertTriangle size={18} /> Your seed phrase is your wallet</h3>
        <p>
          Anyone with these 12 words can access your funds. FundsU cannot recover
          them. Write them down offline, in order, and never share them — not even
          with us.
        </p>
      </div>

      {!generated ? (
        <>
          <div className="confirmation-check">
            <label>
              <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} />
              I understand that if I lose my seed phrase, I lose access to this wallet.
            </label>
          </div>
          <button className="generate-button" disabled={!understood} onClick={() => generateNewSeedPhrase()}>
            <KeyRound size={16} /> Generate my seed phrase
          </button>
        </>
      ) : (
        <>
          <div className="seed-phrase-display">
            <h3>Your seed phrase</h3>
            <p>Make sure nobody is watching your screen, then reveal and write the words down in order.</p>
            <div className={`seed-phrase-grid ${revealed ? "" : "is-blurred"}`} aria-hidden={!revealed}>
              {seedPhrase.map((word, index) => (
                <div key={index} className="seed-word">
                  <span className="word-number">{index + 1}.</span>
                  <span className="word-text">{word}</span>
                </div>
              ))}
            </div>
            <div className="seed-actions">
              <button className="reveal-button" onClick={() => setRevealed((r) => !r)}>
                {revealed ? <EyeOff size={15} /> : <Eye size={15} />}
                {revealed ? "Hide" : "Reveal"}
              </button>
              <button className="copy-button" onClick={copyToClipboard} disabled={!revealed}>
                <Copy size={15} /> {isCopied ? "Copied!" : "Copy"}
              </button>
              <button className="download-button" onClick={downloadSeedPhrase}>
                <Download size={15} /> Download backup
              </button>
            </div>
          </div>
          <div className="confirmation-check">
            <label>
              <input type="checkbox" checked={hasSaved} onChange={(e) => setHasSaved(e.target.checked)} />
              I have saved my seed phrase in a secure location.
            </label>
          </div>
          <button className="continue-button" onClick={onConfirm} disabled={!hasSaved}>
            Continue to Verification
          </button>
        </>
      )}
    </div>
  );
}
