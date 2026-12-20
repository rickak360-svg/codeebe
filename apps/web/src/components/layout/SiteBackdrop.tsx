function WaveBand({
  className,
  fill,
  duration,
  reverse = false,
}: {
  className: string;
  fill: string;
  duration: string;
  reverse?: boolean;
}) {
  return (
    <div className={`site-wave ${className}`}>
      <div
        className="site-wave-track"
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((copy) => (
          <svg key={copy} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
            <path
              d="M0 92C180 148 300 28 480 78C660 128 780 168 960 108C1140 48 1260 28 1440 86V220H0Z"
              fill={fill}
            />
          </svg>
        ))}
      </div>
    </div>
  );
}

export function SiteBackdrop() {
  return (
    <div className="site-backdrop" aria-hidden>
      <div className="site-glow site-glow-a" />
      <div className="site-glow site-glow-b" />
      <div className="site-glow site-glow-c" />

      <WaveBand className="site-wave-top" fill="var(--wave-top)" duration="36s" />
      <WaveBand className="site-wave-mid" fill="var(--wave-mid)" duration="28s" reverse />
      <WaveBand className="site-wave-low" fill="var(--wave-low)" duration="22s" />
      <WaveBand className="site-wave-bottom" fill="var(--wave-bottom)" duration="18s" reverse />

      <span className="site-float site-float-orb site-float-a" />
      <span className="site-float site-float-ring site-float-b" />
      <span className="site-float site-float-dot site-float-c" />
      <span className="site-float site-float-square site-float-d" />
      <span className="site-float site-float-ring site-float-e" />
      <span className="site-float site-float-orb site-float-f" />
      <span className="site-float site-float-plus site-float-g" />
      <span className="site-float site-float-dot site-float-h" />
      <span className="site-float site-float-diamond site-float-i" />
    </div>
  );
}
