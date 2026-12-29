"use client";
import { Logo } from "./Logo";
import "../styles/splash.css";

export function SplashScreen() {
  return (
    <div className="splash-container" role="status" aria-live="polite">
      <Logo size={72} />
      <div className="splash-spinner" aria-hidden="true" />
      <p className="splash-caption">Loading FundsU…</p>
    </div>
  );
}
