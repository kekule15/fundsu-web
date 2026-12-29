"use client";
import { ChangeEvent, ClipboardEvent, useRef, useState } from "react";
import { Eye, EyeOff, Upload } from "lucide-react";
import "../styles/wallet-gate.css";
import { useWalletGeneration } from "@/context/WalletGenerationContext";

export default function ImportWallet({ onConfirm }: { onConfirm: () => void }) {
  const [seedPhrase, setSeedPhrase] = useState<string[]>(Array(12).fill(""));
  const [isUploading, setIsUploading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { restoreFromSeedPhrase } = useWalletGeneration();
  const filled = seedPhrase.filter((w) => w.trim()).length;

  const handleInputChange = (index: number, value: string) => {
    const next = [...seedPhrase];
    next[index] = value.trim().toLowerCase();
    setSeedPhrase(next);
  };

  // Pasting a full phrase into any box distributes the words in order.
  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const words = e.clipboardData.getData("text").trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length > 1) {
      e.preventDefault();
      setSeedPhrase(Array.from({ length: 12 }, (_, i) => words[i] ?? ""));
    }
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setError("");
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsedData = JSON.parse(e.target?.result as string);
        if (parsedData?.source === "solana-wallet-app" && Array.isArray(parsedData.seedPhrase)) {
          setSeedPhrase(Array.from({ length: 12 }, (_, i) => parsedData.seedPhrase[i] ?? ""));
        } else {
          setError("Invalid wallet file format");
        }
      } catch {
        setError("Failed to read wallet file");
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsText(file);
  };

  const handleImport = async () => {
    setError("");
    if (filled !== 12) {
      setError("Please fill in all 12 seed phrase words");
      return;
    }
    setIsImporting(true);
    try {
      await restoreFromSeedPhrase(seedPhrase.map((w) => w.trim().toLowerCase()));
      onConfirm();
    } catch {
      setError("Invalid seed phrase. Please check your words and try again.");
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="import-wallet">
      <div className="upload-section">
        <h3>Upload wallet file</h3>
        <p>Select a backup file previously exported from FundsU.</p>
        <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".txt,.json" style={{ display: "none" }} />
        <div className="gate-actions">
          <button className="upload-button" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
            <Upload size={15} /> {isUploading ? "Processing…" : "Choose wallet file"}
          </button>
        </div>
      </div>
      <div className="divider"><span>OR</span></div>
      <div className="manual-import">
        <h3>Enter seed phrase</h3>
        <p>Type the 12 words in order, or paste the whole phrase into any box. It never leaves this device.</p>
        <div className="seed-phrase-grid">
          {seedPhrase.map((word, index) => (
            <div key={index} className="seed-word-input">
              <label htmlFor={`seed-word-${index}`}>{index + 1}.</label>
              <input
                id={`seed-word-${index}`}
                type={showWords ? "text" : "password"}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={word}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onPaste={handlePaste}
                placeholder={`Word ${index + 1}`}
              />
            </div>
          ))}
        </div>
        <p className="import-progress">{filled} of 12 words entered</p>
        <div className="gate-actions">
          <button className="reveal-button" onClick={() => setShowWords((s) => !s)}>
            {showWords ? <EyeOff size={15} /> : <Eye size={15} />}
            {showWords ? "Hide words" : "Show words"}
          </button>
        </div>
        {error && <div className="error-message" role="alert">{error}</div>}
        <button className="import-button" onClick={handleImport} disabled={isImporting || filled !== 12}>
          {isImporting ? "Importing…" : "Import Wallet"}
        </button>
      </div>
    </div>
  );
}
