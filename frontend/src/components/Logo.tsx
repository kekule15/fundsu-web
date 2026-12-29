export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="FundsU logo" style={{ flexShrink: 0, filter: "drop-shadow(0 10px 22px rgba(124,92,255,.35))" }}>
      <defs>
        <linearGradient id="fu-logo-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8b6cff" />
          <stop offset="0.52" stopColor="#5b8cff" />
          <stop offset="1" stopColor="#00d4a6" />
        </linearGradient>
        <linearGradient id="fu-logo-sheen" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#fu-logo-grad)" />
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#fu-logo-sheen)" />
      <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="17.25" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.5" />
      {/* Elegant F formed by rising bars, U cradling it below */}
      <path d="M22 15h21l-3.2 6.4H28.6v5.2h9.6l-3 6h-6.6v7.2h-6.6z" fill="#fff" />
      <path d="M22 39.8v3.4c0 4.7 3.8 7.8 10 7.8s10-3.1 10-7.8v-3.4h-6.4v3.2c0 1.5-1.3 2.4-3.6 2.4s-3.6-.9-3.6-2.4v-3.2z" fill="#fff" opacity=".96" />
    </svg>
  );
}

export function Logo({ size = 40, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <LogoMark size={size} />
      {showText && (
        <span style={{ fontSize: size * 0.62, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: "var(--fu-text)" }}>FundsU<em style={{ fontStyle: "normal", background: "var(--fu-gradient)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>U</em></span>
      )}
    </span>
  );
}
