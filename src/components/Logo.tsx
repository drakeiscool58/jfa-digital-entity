type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3" aria-label="JFA;LKJD KBE">
      <svg
        className={compact ? "h-9 w-9" : "h-11 w-11"}
        viewBox="0 0 64 64"
        role="img"
        aria-labelledby="logo-title"
      >
        <title id="logo-title">JFA;LKJD KBE signal mark</title>
        <defs>
          <linearGradient id="logo-core" x1="8" x2="56" y1="10" y2="54">
            <stop offset="0" stopColor="#76f7ff" />
            <stop offset="0.42" stopColor="#a989ff" />
            <stop offset="0.72" stopColor="#68ffa3" />
            <stop offset="1" stopColor="#ffc05e" />
          </linearGradient>
          <filter id="logo-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect
          x="5"
          y="5"
          width="54"
          height="54"
          rx="8"
          fill="#07090f"
          stroke="url(#logo-core)"
          strokeWidth="2"
        />
        <path
          d="M17 38c6-18 18-23 30-14M17 26c8 4 15 11 20 22M25 49c4-13 11-23 22-30"
          fill="none"
          stroke="url(#logo-core)"
          strokeLinecap="round"
          strokeWidth="3.2"
          filter="url(#logo-glow)"
        />
        <circle cx="17" cy="38" r="3" fill="#76f7ff" />
        <circle cx="47" cy="19" r="3" fill="#ffc05e" />
        <circle cx="37" cy="48" r="3" fill="#68ffa3" />
      </svg>
      {!compact && (
        <div className="leading-none">
          <span className="block text-sm font-semibold text-white">
            JFA;LKJD KBE
          </span>
          <span className="mt-1 block text-xs text-slate-400">
            The Unpronounced Signal
          </span>
        </div>
      )}
    </div>
  );
}
