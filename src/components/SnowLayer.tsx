import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  drift: number;
  alpha: number;
  isCrystal: boolean;
}

export default function SnowLayer({ density = 220 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastFrameTime = performance.now();
    const flakes: Flake[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const init = () => {
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      flakes.length = 0;
      for (let index = 0; index < density; index++) {
        const isCrystal = index % 5 === 0;
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: isCrystal
            ? (Math.random() * 3.5 + 2.2) * dpr
            : (Math.random() * 2.4 + 0.8) * dpr,
          vy: (Math.random() * 0.75 + 0.4) * dpr,
          vx: (Math.random() - 0.5) * 0.25 * dpr,
          drift: Math.random() * Math.PI * 2,
          alpha: isCrystal
            ? Math.random() * 0.45 + 0.5
            : Math.random() * 0.6 + 0.35,
          isCrystal,
        });
      }
    };

    const drawCrystal = (x: number, y: number, radius: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = Math.max(1, radius * 0.22);
      ctx.lineCap = "round";
      ctx.shadowColor = `rgba(255, 255, 255, ${alpha})`;
      ctx.shadowBlur = radius * 1.5;
      for (let ray = 0; ray < 3; ray++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-radius, 0);
        ctx.lineTo(radius, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = (now: number) => {
      const delta = Math.min((now - lastFrameTime) / 16.666, 3);
      lastFrameTime = now;
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.drift += 0.015 * delta;
        flake.x += (flake.vx + Math.sin(flake.drift) * 0.35 * dpr) * delta;
        flake.y += flake.vy * delta;

        if (flake.y > height + 15) {
          flake.y = -15;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 15) flake.x = -15;
        if (flake.x < -15) flake.x = width + 15;

        if (flake.isCrystal) {
          const shimmer = 0.6 + (Math.sin(flake.drift * 2) + 1) * 0.2;
          drawCrystal(flake.x, flake.y, flake.r, flake.alpha * shimmer);
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 250, 240, ${flake.alpha})`;
          ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      animationFrame = requestAnimationFrame(draw);
    };

    init();
    animationFrame = requestAnimationFrame(draw);
    window.addEventListener("resize", init);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", init);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
