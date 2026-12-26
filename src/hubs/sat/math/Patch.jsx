// The 800 Club patch: a gold sewn-on badge. on = earned; otherwise a grey outline waiting for it.
export default function Patch({ on = true, size = 64, label }) {
  const pts = Array.from({ length: 48 }, (_, i) => { const a = (i * Math.PI) / 24, r = i % 2 ? 45 : 49; return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
  const [edge, face, ring, ink] = on ? ["#B87A0E", "#2A2350", "#F2C14E", "#FFD978"] : ["#CFCBDD", "#F4F2F9", "#BDB8D0", "#9A94B4"];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label || (on ? "800 patch, earned" : "800 patch, not earned yet")} style={{ flexShrink: 0 }}>
      <polygon points={pts} fill={edge} /><circle cx="50" cy="50" r="41" fill={face} /><circle cx="50" cy="50" r="36" fill="none" stroke={ring} strokeWidth="2" strokeDasharray="4.5 3" />
      <text x="50" y="57" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="25" fill={ink}>800</text><text x="50" y="71" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="11" letterSpacing="2.5" fill={ink}>CLUB</text>
      <path d="M50 17l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill={ink} />
    </svg>
  );
}
