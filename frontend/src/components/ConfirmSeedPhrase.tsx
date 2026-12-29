"use client";
import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import "../styles/wallet-gate.css";
import { useWalletGeneration } from "@/context/WalletGenerationContext";

export default function ConfirmSeedPhrase({ onBack }: { onBack: () => void }) {
  const [confirmationWords, setConfirmationWords] = useState<Record<number, string>>({});
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const { seedPhrase, restoreFromSeedPhrase } = useWalletGeneration();

  const verificationIndexes = useMemo(() => {
    const indexes: number[] = [];
    while (indexes.length < 3) {
      const randomIndex = Math.floor(Math.random() * 12);
      if (!indexes.includes(randomIndex)) indexes.push(randomIndex);
    }
    return indexes.sort((a, b) => a - b);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVerification = async () => {
    setError("");
    for (const index of verificationIndexes) {
      const word = (confirmationWords[index] ?? "").trim().toLowerCase();
      if (!word) {
        setError("Please enter all verification words");
        return;
      }
      if (seedPhrase[index] !== word) {
        setError(`Word at position ${index + 1} is incorrect`);
        return;
      }
    }
    setIsVerifying(true);
    try {
      await restoreFromSeedPhrase(seedPhrase);
    } catch {
      setError("Failed to restore wallet. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="confirm-seed-phrase">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={15} /> Back
      </button>
      <h2>Verify your seed phrase</h2>
      <p>Enter these words from your saved phrase to confirm you stored it correctly.</p>
      <div className="verification-words">
        {verificationIndexes.map((index) => (
          <div key={index} className="verification-word-input">
            <label htmlFor={`verify-word-${index}`}>#{index + 1}</label>
            <input
              id={`verify-word-${index}`}
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={confirmationWords[index] ?? ""}
              onChange={(e) => setConfirmationWords((prev) => ({ ...prev, [index]: e.target.value }))}
              placeholder={`Enter word #${index + 1}`}
            />
          </div>
        ))}
      </div>
      {error && <div className="error-message" role="alert">{error}</div>}
      <button className="verify-button" onClick={handleVerification} disabled={isVerifying}>
        {isVerifying ? "Verifying…" : "Verify and Connect Wallet"}
      </button>
    </div>
  );
}
