type DecorativeProps = { className?: string };

export function MarcoOrnamental({ className = "" }: DecorativeProps) {
  const corners = [
    { x: 16, y: 16, rotation: 0 },
    { x: 384, y: 16, rotation: 90 },
    { x: 384, y: 584, rotation: 180 },
    { x: 16, y: 584, rotation: 270 },
  ];

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 400 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ornamento-oro-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D77A" />
          <stop offset="50%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#8C6D14" />
        </linearGradient>
      </defs>
      <rect
        x="8"
        y="8"
        width="384"
        height="584"
        rx="10"
        fill="none"
        stroke="url(#ornamento-oro-grad)"
        strokeWidth="3"
      />
      <rect
        x="18"
        y="18"
        width="364"
        height="564"
        rx="6"
        fill="none"
        stroke="url(#ornamento-oro-grad)"
        strokeWidth="1"
        opacity="0.7"
      />
      {corners.map((corner) => (
        <g
          key={`${corner.x}-${corner.y}`}
          transform={`translate(${corner.x} ${corner.y}) rotate(${corner.rotation})`}
        >
          <path
            d="M0,0 L28,0 M0,0 L0,28"
            fill="none"
            stroke="url(#ornamento-oro-grad)"
            strokeWidth="3"
          />
          <circle cx="8" cy="8" r="3" fill="#F5D77A" />
          <path
            d="M4,4 Q16,2 22,10 Q14,18 6,14"
            fill="none"
            stroke="url(#ornamento-oro-grad)"
            strokeWidth="1.5"
          />
        </g>
      ))}
    </svg>
  );
}

export function CoronaLaurel({ className = "" }: DecorativeProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 200 200"
      fill="none"
    >
      <defs>
        <linearGradient id="ornamento-laurel-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D77A" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      {[1, -1].map((direction) => (
        <g
          key={direction}
          transform={`scale(${direction},1) translate(${direction === 1 ? 0 : -200},0)`}
        >
          {[0, 1, 2, 3, 4, 5, 6].map((index) => {
            const x = 40 + index * 16;
            const y = 150 - index * 14;

            return (
              <ellipse
                key={index}
                cx={x}
                cy={y}
                rx="10"
                ry="4"
                fill="url(#ornamento-laurel-grad)"
                transform={`rotate(${-35 - index * 6} ${x} ${y})`}
                opacity="0.9"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export function MoñoNavidad({ className = "" }: DecorativeProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 160 90"
      fill="none"
    >
      <defs>
        <linearGradient id="ornamento-rojo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D22B2B" />
          <stop offset="100%" stopColor="#7B1E1E" />
        </linearGradient>
        <linearGradient
          id="ornamento-mono-oro-grad"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#F5D77A" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      <path
        d="M80 45 C50 15 20 25 25 45 C30 65 60 65 80 45 Z"
        fill="url(#ornamento-rojo-grad)"
      />
      <path
        d="M80 45 C110 15 140 25 135 45 C130 65 100 65 80 45 Z"
        fill="url(#ornamento-rojo-grad)"
      />
      <path
        d="M80 48 L55 85 L68 82 L78 55 Z"
        fill="url(#ornamento-rojo-grad)"
      />
      <path
        d="M80 48 L105 85 L92 82 L82 55 Z"
        fill="url(#ornamento-rojo-grad)"
      />
      <ellipse
        cx="80"
        cy="45"
        rx="10"
        ry="12"
        fill="url(#ornamento-mono-oro-grad)"
      />
    </svg>
  );
}

const sparkles = [
  { top: "8%", left: "14%", size: 3, duration: "2.8s", delay: "0.2s" },
  { top: "14%", left: "82%", size: 5, duration: "3.6s", delay: "1.1s" },
  { top: "27%", left: "8%", size: 4, duration: "3.1s", delay: "0.7s" },
  { top: "34%", left: "91%", size: 3, duration: "4s", delay: "1.5s" },
  { top: "46%", left: "18%", size: 5, duration: "3.4s", delay: "0.4s" },
  { top: "53%", left: "77%", size: 4, duration: "2.9s", delay: "1.8s" },
  { top: "62%", left: "5%", size: 3, duration: "3.8s", delay: "0.9s" },
  { top: "69%", left: "94%", size: 5, duration: "3.2s", delay: "0.1s" },
  { top: "77%", left: "23%", size: 4, duration: "4.1s", delay: "1.3s" },
  { top: "83%", left: "71%", size: 3, duration: "3s", delay: "0.6s" },
  { top: "91%", left: "39%", size: 5, duration: "3.7s", delay: "1.6s" },
  { top: "21%", left: "55%", size: 3, duration: "3.3s", delay: "0.3s" },
  { top: "58%", left: "48%", size: 4, duration: "4.2s", delay: "1s" },
  { top: "39%", left: "66%", size: 5, duration: "3.5s", delay: "1.9s" },
];

export function Destellos({ className = "" }: DecorativeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {sparkles.map((sparkle, index) => (
        <span
          key={index}
          className="absolute animate-ping rounded-full bg-[#F5D77A] opacity-70"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            animationDuration: sparkle.duration,
            animationDelay: sparkle.delay,
          }}
        />
      ))}
    </div>
  );
}
