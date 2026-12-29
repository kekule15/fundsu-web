"use client";
import { Coins, Lock, Unlock } from "lucide-react";
import "../styles/FloatingRight.css";

// Replaces the old placeholder Featured Blog card (which linked to
// example.com) with an honest how-it-works rail.
export function FloatingRight() {
  return (
    <aside className="floating-right">
      <h2 className="floating-title">How FundsU works</h2>
      <ol className="how-steps">
        <li>
          <Coins size={18} />
          <div>
            <strong>Create or contribute</strong>
            <p>Set a target in SOL, or back a campaign you believe in.</p>
          </div>
        </li>
        <li>
          <Lock size={18} />
          <div>
            <strong>Funds stay locked</strong>
            <p>Contributions sit in the campaign account on Solana Devnet.</p>
          </div>
        </li>
        <li>
          <Unlock size={18} />
          <div>
            <strong>Goal met, author withdraws</strong>
            <p>Only the campaign author can withdraw once the target is reached.</p>
          </div>
        </li>
      </ol>
    </aside>
  );
}
