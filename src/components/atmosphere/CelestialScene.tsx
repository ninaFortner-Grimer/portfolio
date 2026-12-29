/**
 * Hero-grade Saturn-inspired ringed celestial body & distant architectural station
 * composed with SVG lighting, atmospheric rim shadows, and restrained blue/purple depth.
 */
export function CelestialScene({ variant = "hero" }: { variant?: "hero" | "observatory" }) {
  if (variant === "observatory") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-120px] h-[440px] w-[440px] opacity-65 md:-top-16 md:right-[-40px]"
      >
        <svg viewBox="0 0 460 460" className="h-full w-full" fill="none">
          <defs>
            <radialGradient id="obs-core" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#1d3c74" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#081329" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#02050c" stopOpacity="0.95" />
            </radialGradient>
            <linearGradient id="obs-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9ec5ff" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#2f7cf6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#452e6b" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <circle cx="230" cy="230" r="172" stroke="rgba(158,197,255,0.12)" strokeDasharray="2 10" />
          <circle cx="230" cy="230" r="138" stroke="rgba(158,197,255,0.16)" />
          <path d="M230 42 L230 68 M230 392 L230 418 M42 230 L68 230 M392 230 L418 230" stroke="rgba(158,197,255,0.3)" />
          <circle cx="230" cy="230" r="88" fill="url(#obs-core)" stroke="rgba(158,197,255,0.22)" />
          <ellipse
            cx="230"
            cy="230"
            rx="196"
            ry="44"
            transform="rotate(-22 230 230)"
            stroke="url(#obs-ring)"
            strokeWidth="1.4"
          />
          <circle cx="348" cy="148" r="3" fill="#cde1ff" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-36 -right-44 h-[440px] w-[440px] select-none opacity-35 sm:-top-28 sm:-right-32 sm:h-[580px] sm:w-[580px] sm:opacity-75 lg:-top-20 lg:right-[-80px] lg:h-[760px] lg:w-[760px] lg:opacity-100"
    >
      {/* Distant ambient blue nebula glow behind planet */}
      <div
        className="absolute inset-8 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 42% 40%, rgba(47,124,246,0.26) 0%, rgba(46,24,74,0.22) 48%, transparent 74%)",
        }}
      />

      <svg viewBox="0 0 680 680" className="relative h-full w-full" fill="none">
        <defs>
          {/* Planet sphere body shading */}
          <radialGradient id="saturn-body" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#264b8c" />
            <stop offset="28%" stopColor="#122750" />
            <stop offset="68%" stopColor="#071022" />
            <stop offset="100%" stopColor="#02050b" />
          </radialGradient>

          {/* Atmospheric limb highlight */}
          <radialGradient id="saturn-rim" cx="25%" cy="22%" r="76%">
            <stop offset="66%" stopColor="#2f7cf6" stopOpacity="0" />
            <stop offset="92%" stopColor="#7bb2ff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#cde1ff" stopOpacity="0.72" />
          </radialGradient>

          {/* Back / front ring gradients */}
          <linearGradient id="ring-outer" x1="80" y1="240" x2="600" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9ec5ff" stopOpacity="0.06" />
            <stop offset="28%" stopColor="#9ec5ff" stopOpacity="0.46" />
            <stop offset="56%" stopColor="#2f7cf6" stopOpacity="0.32" />
            <stop offset="82%" stopColor="#5e3e91" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9ec5ff" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="ring-inner" x1="120" y1="260" x2="560" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cde1ff" stopOpacity="0.08" />
            <stop offset="35%" stopColor="#cde1ff" stopOpacity="0.58" />
            <stop offset="70%" stopColor="#4f94ff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#452e6b" stopOpacity="0.05" />
          </linearGradient>

          <clipPath id="clip-front-half">
            <rect x="0" y="340" width="680" height="340" />
          </clipPath>
          <clipPath id="clip-back-half">
            <rect x="0" y="0" width="680" height="340" />
          </clipPath>
        </defs>

        {/* Fine distant orbital telemetry rings (architectural, minimal) */}
        <circle cx="340" cy="340" r="286" stroke="rgba(158,197,255,0.08)" strokeDasharray="2 14" />
        <circle cx="340" cy="340" r="236" stroke="rgba(158,197,255,0.06)" />

        {/* Small moonlet */}
        <circle cx="122" cy="186" r="11" fill="#0d1d3b" stroke="rgba(158,197,255,0.34)" strokeWidth="0.9" />
        <circle cx="118" cy="183" r="4" fill="rgba(158,197,255,0.22)" />

        {/* Back arc of Saturn-inspired rings */}
        <g className="animate-orbit-drift" style={{ transformOrigin: "340px 340px" }}>
          <g clipPath="url(#clip-back-half)">
            <ellipse cx="340" cy="340" rx="285" ry="64" stroke="url(#ring-outer)" strokeWidth="18" />
            <ellipse cx="340" cy="340" rx="242" ry="54" stroke="url(#ring-inner)" strokeWidth="4" />
            <ellipse cx="340" cy="340" rx="212" ry="47" stroke="rgba(158,197,255,0.18)" strokeWidth="1.2" />
          </g>
        </g>

        {/* Main celestial sphere */}
        <circle cx="340" cy="340" r="144" fill="url(#saturn-body)" />
        {/* Faint atmospheric cloud bands */}
        <ellipse cx="340" cy="306" rx="134" ry="18" fill="rgba(120,174,255,0.05)" />
        <ellipse cx="340" cy="356" rx="138" ry="14" fill="rgba(47,124,246,0.045)" />
        <ellipse cx="340" cy="396" rx="116" ry="12" fill="rgba(70,42,115,0.08)" />
        {/* Bright crescent rim */}
        <circle cx="340" cy="340" r="144" fill="url(#saturn-rim)" />
        <circle cx="340" cy="340" r="144.5" stroke="rgba(158,197,255,0.24)" strokeWidth="0.9" />

        {/* Front arc of Saturn-inspired rings overlapping sphere */}
        <g className="animate-orbit-drift" style={{ transformOrigin: "340px 340px" }}>
          <g clipPath="url(#clip-front-half)">
            <ellipse cx="340" cy="340" rx="285" ry="64" stroke="url(#ring-outer)" strokeWidth="18" />
            <ellipse cx="340" cy="340" rx="242" ry="54" stroke="url(#ring-inner)" strokeWidth="4" />
            <ellipse cx="340" cy="340" rx="212" ry="47" stroke="rgba(158,197,255,0.22)" strokeWidth="1.2" />
          </g>
        </g>

        {/* Subtle geometric celestial station ticks */}
        <circle cx="524" cy="212" r="2.6" fill="#e8eef7" />
        <circle cx="524" cy="212" r="9" stroke="rgba(158,197,255,0.28)" strokeWidth="0.8" />
        <line x1="533" y1="212" x2="564" y2="212" stroke="rgba(158,197,255,0.2)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
