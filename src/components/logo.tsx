import { useId } from "react";
import { BRAND_CONFIG } from "@/config/brand";

export function FlaconMark({
  size = 44,
  className = "",
  shimmer = true,
}: {
  size?: number;
  className?: string;
  shimmer?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gGold = `${uid}-gold`;
  const gGoldBright = `${uid}-bright`;
  const gElixir = `${uid}-elixir`;
  const gSheen = `${uid}-sheen`;
  const gGlow = `${uid}-glow`;
  const clipBody = `${uid}-clip`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={`shrink-0 overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8e5b4" />
          <stop offset="35%" stopColor="#e2be72" />
          <stop offset="70%" stopColor="#b98d3e" />
          <stop offset="100%" stopColor="#f0d592" />
        </linearGradient>
        <linearGradient id={gGoldBright} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4d2" />
          <stop offset="45%" stopColor="#e4c174" />
          <stop offset="100%" stopColor="#9c732e" />
        </linearGradient>
        <linearGradient id={gElixir} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8c26b" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#b8842d" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7a5216" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id={gSheen} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="0" />
          <stop offset="45%" stopColor="#fff6d6" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#fff6d6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff8e0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={gGlow} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#e8c370" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#c29542" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#c29542" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipBody}>
          <polygon points="27,34 69,34 77,45 77,78 68,87 28,87 19,78 19,45" />
        </clipPath>
      </defs>

      {/* Soft warm gold ambient halo */}
      <circle cx="48" cy="54" r="38" fill={`url(#${gGlow})`} />

      {/* Atomizer spray mist & fine droplets */}
      <g className={shimmer ? "mist-pulse" : ""}>
        <line x1="61" y1="14" x2="73" y2="10" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        <line x1="61" y1="15.5" x2="77" y2="15.5" stroke={`url(#${gGold})`} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
        <line x1="61" y1="17" x2="73" y2="21" stroke={`url(#${gGold})`} strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        <circle cx="78" cy="8.5" r="1.4" fill="#f8e5b4" opacity="0.9" />
        <circle cx="83" cy="13" r="1.1" fill="#e2be72" opacity="0.8" />
        <circle cx="84.5" cy="18.5" r="1.5" fill="#f8e5b4" opacity="0.85" />
        <circle cx="79" cy="23.5" r="1.15" fill="#e2be72" opacity="0.7" />
        <circle cx="88.5" cy="15.2" r="0.95" fill="#fff4d2" opacity="0.65" />
        <circle cx="73.5" cy="6.5" r="0.85" fill="#fff4d2" opacity="0.65" />
      </g>

      {/* Atomizer nozzle head */}
      <rect x="40" y="9" width="16" height="11" rx="2" fill={`url(#${gGoldBright})`} />
      <rect x="42" y="10.5" width="12" height="2" rx="1" fill="#fff7db" opacity="0.5" />
      {/* Nozzle orifice on right side */}
      <circle cx="54.2" cy="15.5" r="1.7" fill="#17130e" stroke="#f8e5b4" strokeWidth="0.7" />

      {/* Fluted luxury metallic collar */}
      <rect x="34" y="21.5" width="28" height="6.5" rx="1.6" fill={`url(#${gGold})`} />
      <line x1="39" y1="22.5" x2="39" y2="27" stroke="#1c160f" strokeWidth="0.9" opacity="0.45" />
      <line x1="44" y1="22.5" x2="44" y2="27" stroke="#1c160f" strokeWidth="0.9" opacity="0.45" />
      <line x1="48" y1="22.5" x2="48" y2="27" stroke="#1c160f" strokeWidth="0.9" opacity="0.45" />
      <line x1="52" y1="22.5" x2="52" y2="27" stroke="#1c160f" strokeWidth="0.9" opacity="0.45" />
      <line x1="57" y1="22.5" x2="57" y2="27" stroke="#1c160f" strokeWidth="0.9" opacity="0.45" />

      {/* Stepped crystal neck */}
      <path d="M37 28h22l2.5 5.5H34.5z" fill={`url(#${gGoldBright})`} opacity="0.9" />

      {/* Outer faceted crystal flacon body */}
      <polygon
        points="27,34 69,34 77,45 77,78 68,87 28,87 19,78 19,45"
        fill="#120f0b"
        fillOpacity="0.88"
        stroke={`url(#${gGold})`}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Golden elixir chamber inside the crystal */}
      <polygon
        points="25,48 71,48 71,75.5 64.5,81.5 31.5,81.5 25,75.5"
        fill={`url(#${gElixir})`}
      />
      {/* Liquid meniscus highlight */}
      <line x1="25" y1="48" x2="71" y2="48" stroke="#f8e5b4" strokeWidth="1" opacity="0.65" />

      {/* Inner crystal bevel frame & cut-glass corner facets */}
      <polygon
        points="30,38.5 66,38.5 72.5,47 72.5,75 65,82 31,82 23.5,75 23.5,47"
        fill="none"
        stroke={`url(#${gGold})`}
        strokeWidth="1"
        opacity="0.55"
      />
      <line x1="27" y1="34" x2="30" y2="38.5" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.7" />
      <line x1="69" y1="34" x2="66" y2="38.5" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.7" />
      <line x1="19" y1="45" x2="23.5" y2="47" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.6" />
      <line x1="77" y1="45" x2="72.5" y2="47" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.6" />
      <line x1="19" y1="78" x2="23.5" y2="75" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.6" />
      <line x1="77" y1="78" x2="72.5" y2="75" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.6" />
      <line x1="28" y1="87" x2="31" y2="82" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.7" />
      <line x1="68" y1="87" x2="65" y2="82" stroke={`url(#${gGold})`} strokeWidth="1" opacity="0.7" />

      {/* Central faceted diamond jewel emblem */}
      <polygon
        points="48,46 58,60 48,74 38,60"
        fill={`url(#${gGoldBright})`}
      />
      <polygon
        points="48,46 58,60 48,60"
        fill="#fff6d6"
        opacity="0.45"
      />
      <polygon
        points="48,60 58,60 48,74"
        fill="#8a6220"
        opacity="0.45"
      />
      <polygon
        points="48,51.5 53.5,60 48,68.5 42.5,60"
        fill="none"
        stroke="#fff5d4"
        strokeWidth="0.9"
        opacity="0.75"
      />

      {/* Heavy crystal glass base reflection */}
      <line x1="33" y1="84.5" x2="63" y2="84.5" stroke="#fff4d2" strokeWidth="1.1" opacity="0.45" />

      {/* Subtle animated diagonal gold shimmer sweep clipped to flacon body */}
      {shimmer && (
        <g clipPath={`url(#${clipBody})`}>
          <rect
            x="-40"
            y="26"
            width="36"
            height="70"
            transform="skewX(-22)"
            fill={`url(#${gSheen})`}
            className="flacon-shimmer"
          />
        </g>
      )}
    </svg>
  );
}

export function Logo({ name, caption, compact = false }: { name?: string; caption?: string; compact?: boolean }) {
  const n = name || BRAND_CONFIG.name;
  const parts = n.split(" ");
  const last = parts.length > 1 ? parts.pop() : "";
  return (
    <span className="group flex items-center gap-3" data-testid="logo">
      <span className="relative flex items-center justify-center">
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[rgba(197,160,89,0.22)] blur-md transition-opacity duration-500 group-hover:opacity-100 opacity-75" />
        <FlaconMark size={compact ? 36 : 44} className="relative transition-transform duration-500 group-hover:scale-[1.04]" />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[24px] md:text-[28px] leading-none tracking-[0.02em] text-[#141414] font-medium">
          {parts.join(" ")}
          {last && <span className="gold-text italic ml-1.5 font-semibold">{last}</span>}
        </span>
        {!compact && (
          <span className="font-mono text-[8.5px] uppercase tracking-[0.32em] text-[#8A6D2F] mt-1 hidden sm:block">
            {caption || "Haute Parfumerie Vault"}
          </span>
        )}
      </span>
    </span>
  );
}

export function LuxuryCrest({ name }: { name?: string }) {
  const n = name || BRAND_CONFIG.name;
  const parts = n.split(" ");
  const last = parts.length > 1 ? parts.pop() : "";
  return (
    <div className="flex flex-col items-center text-center mb-6 rise" data-testid="luxury-crest">
      <div className="relative flex items-center justify-center">
        {/* Soft champagne-gold atmospheric aura */}
        <div className="pointer-events-none absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.24)_0%,rgba(184,134,11,0.06)_50%,transparent_72%)] crest-glow" />

        {/* Ornate double-ring golden crest medallion */}
        <div className="relative w-28 h-28 md:w-32 md:h-32 flex items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="crestRingGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D4AF5A" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#9C7321" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#D4AF5A" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {/* Outer delicate circle */}
            <circle cx="70" cy="70" r="65" fill="#FFFFFF" fillOpacity="0.92" stroke="url(#crestRingGrad)" strokeWidth="1.4" />
            {/* Inner filigree octagonal ring */}
            <polygon
              points="70,11 112,28 129,70 112,112 70,129 28,112 11,70 28,28"
              fill="none"
              stroke="url(#crestRingGrad)"
              strokeWidth="1"
              opacity="0.75"
            />
            {/* Cardinal diamond pips */}
            <polygon points="70,2 73.5,5.5 70,9 66.5,5.5" fill="#B8860B" />
            <polygon points="70,131 73.5,134.5 70,138 66.5,134.5" fill="#B8860B" />
            <polygon points="2,70 5.5,66.5 9,70 5.5,73.5" fill="#B8860B" />
            <polygon points="131,70 134.5,66.5 138,70 134.5,73.5" fill="#B8860B" />
          </svg>
          <FlaconMark size={78} className="relative drop-shadow-[0_6px_14px_rgba(184,134,11,0.22)]" />
        </div>
      </div>

      {/* Brand signature flanked by champagne-gold hairlines */}
      <div className="flex items-center gap-4 mt-4 w-full max-w-sm justify-center">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgba(197,160,89,0.65)] to-[rgba(184,134,11,0.85)]" />
        <span className="font-display text-xl md:text-2xl tracking-[0.06em] text-[#141414] font-medium whitespace-nowrap">
          {parts.join(" ")}
          {last && <span className="gold-text italic ml-1.5 font-semibold">{last}</span>}
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[rgba(197,160,89,0.65)] to-[rgba(184,134,11,0.85)]" />
      </div>
    </div>
  );
}
