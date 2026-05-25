type LogoProps = {
  size?: number;
  showText?: boolean;
  tagline?: string;
};

export function Logo({ size = 40, showText = true, tagline }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      {/* SVG logo */}
      <div
        className="relative rounded-2xl bg-gradient-to-br from-orange-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-200/60"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 40 40"
          width={size * 0.7}
          height={size * 0.7}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Steam lines */}
          <path
            d="M14 6 C 15 4, 17 4, 18 6"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M19 4 C 20 2, 22 2, 23 4"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Cloche / dome */}
          <path
            d="M8 22 C 8 14, 14 9, 20 9 C 26 9, 32 14, 32 22 Z"
            fill="white"
            opacity="0.95"
          />
          {/* Plateau */}
          <rect x="5" y="22" width="30" height="3" rx="1.5" fill="white" />
          {/* Base */}
          <rect x="9" y="26" width="22" height="2" rx="1" fill="white" opacity="0.7" />
          {/* Petit accent */}
          <circle cx="20" cy="8" r="1.2" fill="white" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col items-start leading-none">
          <span className="font-black text-xl tracking-tight bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
            Woop
          </span>
          <span className="text-[10px] text-slate-400 font-medium">
            {tagline ?? "Ça arrive, vite."}
          </span>
        </div>
      )}
    </div>
  );
}
