type Props = {
  flip?: boolean;
  className?: string;
};

export function WaveDivider({ flip = false, className = "" }: Props) {
  return (
    <div
      className={`pointer-events-none relative h-16 w-full overflow-hidden sm:h-24 ${flip ? "-scale-x-100" : ""} ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="wave-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#ff6b00" fillOpacity="0.28" />
          </pattern>
          <linearGradient id="wave-fade" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.75" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="wave-mask">
            <rect width="1440" height="96" fill="url(#wave-fade)" />
          </mask>
        </defs>
        <g mask="url(#wave-mask)">
          <path
            d="M0 58 C 240 18, 480 18, 720 52 S 1200 90, 1440 40 L1440 70 C 1200 112, 960 84, 720 72 S 240 40, 0 84 Z"
            fill="url(#wave-dots)"
          />
          <path
            d="M0 58 C 240 18, 480 18, 720 52 S 1200 90, 1440 40"
            fill="none"
            stroke="#ff6b00"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
        </g>
      </svg>
    </div>
  );
}
