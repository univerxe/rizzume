/**
 * A cute oracle creature hugging a glowing crystal ball.
 * Pure SVG so it scales crisply and animates via CSS. Decorative only.
 */
export default function CrystalMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      role="img"
      aria-label="A cute oracle peeking over a crystal ball"
    >
      <defs>
        <radialGradient id="m-aura" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#7c6bff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7c6bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="m-body" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#9d8bff" />
          <stop offset="60%" stopColor="#7558e0" />
          <stop offset="100%" stopColor="#4f37b0" />
        </radialGradient>
        <radialGradient id="m-ball" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#dcd3ff" />
          <stop offset="38%" stopColor="#8f7bf0" />
          <stop offset="78%" stopColor="#5a3fb8" />
          <stop offset="100%" stopColor="#2f2170" />
        </radialGradient>
        <linearGradient id="m-stand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd874" />
          <stop offset="100%" stopColor="#d99a2b" />
        </linearGradient>
      </defs>

      {/* glow */}
      <circle cx="210" cy="210" r="205" fill="url(#m-aura)" className="crystal-aura" />

      <g className="mascot-bob">
        {/* ears */}
        <ellipse cx="150" cy="78" rx="26" ry="34" fill="url(#m-body)" transform="rotate(-18 150 78)" />
        <ellipse cx="270" cy="78" rx="26" ry="34" fill="url(#m-body)" transform="rotate(18 270 78)" />
        <ellipse cx="152" cy="84" rx="12" ry="18" fill="#ff93d1" opacity="0.65" transform="rotate(-18 152 84)" />
        <ellipse cx="268" cy="84" rx="12" ry="18" fill="#ff93d1" opacity="0.65" transform="rotate(18 268 84)" />

        {/* head / body */}
        <ellipse cx="210" cy="165" rx="118" ry="108" fill="url(#m-body)" />

        {/* face */}
        <g>
          {/* eyes */}
          <ellipse cx="172" cy="150" rx="22" ry="26" fill="#1b1033" />
          <ellipse cx="248" cy="150" rx="22" ry="26" fill="#1b1033" />
          <circle cx="166" cy="142" r="7.5" fill="#fff" className="mascot-sparkle" />
          <circle cx="242" cy="142" r="7.5" fill="#fff" className="mascot-sparkle" />
          <circle cx="179" cy="158" r="3.5" fill="#fff" opacity="0.8" />
          <circle cx="255" cy="158" r="3.5" fill="#fff" opacity="0.8" />
          {/* blush */}
          <ellipse cx="138" cy="188" rx="17" ry="11" fill="#ff7cc6" opacity="0.6" />
          <ellipse cx="282" cy="188" rx="17" ry="11" fill="#ff7cc6" opacity="0.6" />
          {/* smile */}
          <path d="M196 196 Q210 210 224 196" stroke="#1b1033" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>

        {/* crystal ball in front (covers lower body) */}
        <ellipse cx="210" cy="372" rx="92" ry="20" fill="#000" opacity="0.28" />
        <path d="M150 352 h120 l-14 18 h-92 z" fill="url(#m-stand)" />
        <circle cx="210" cy="268" r="118" fill="url(#m-ball)" opacity="0.96" />
        {/* ball shine + sparkles */}
        <ellipse cx="175" cy="228" rx="34" ry="22" fill="#fff" opacity="0.35" transform="rotate(-25 175 228)" />
        <path d="M250 240 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5 z" fill="#eafbff" className="mascot-twinkle" />
        <circle cx="286" cy="300" r="4" fill="#eafbff" className="mascot-twinkle" style={{ animationDelay: "0.8s" }} />
        <circle cx="168" cy="318" r="3" fill="#eafbff" className="mascot-twinkle" style={{ animationDelay: "1.4s" }} />

        {/* little hands gripping the ball */}
        <ellipse cx="120" cy="250" rx="30" ry="24" fill="url(#m-body)" transform="rotate(20 120 250)" />
        <ellipse cx="300" cy="250" rx="30" ry="24" fill="url(#m-body)" transform="rotate(-20 300 250)" />
      </g>
    </svg>
  );
}
