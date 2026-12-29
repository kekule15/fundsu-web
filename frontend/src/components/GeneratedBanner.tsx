"use client";
import "../styles/generated-banner.css";

const PALETTES: [string, string, string][] = [
  ["#7c5cff", "#00d4a6", "#0b1030"],
  ["#ff7a59", "#ffc24b", "#2a0e1a"],
  ["#38bdf8", "#818cf8", "#071a2e"],
  ["#f472b6", "#a78bfa", "#230b2e"],
  ["#34d399", "#a3e635", "#06231a"],
  ["#fbbf24", "#f87171", "#2a1408"],
];

function hashSeed(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

export function GeneratedBanner({ title, seed }: { title: string; seed: string }) {
  const h = hashSeed(seed || title);
  const [a, b, base] = PALETTES[h % PALETTES.length];
  const angle = 110 + (h % 80);
  const initials = title.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "F";
  return (
    <div className="generated-banner" style={{ background: `radial-gradient(420px 220px at 85% 0%, ${a}66, transparent 60%), radial-gradient(380px 240px at 0% 110%, ${b}55, transparent 60%), linear-gradient(${angle}deg, ${base}, #070812)` }} aria-label={title} role="img">
      <span className="generated-banner-initials" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>{initials}</span>
      <span className="generated-banner-title">{title}</span>
    </div>
  );
}
