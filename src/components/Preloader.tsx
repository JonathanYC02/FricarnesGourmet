import { useEffect, useState } from "react";
import { publicAsset } from "../publicAsset";

interface CriticalImage {
  src: string;
  timeout: number;
}

const CRITICAL_IMAGES: CriticalImage[] = [
  { src: "/marca/logo-original.jpg", timeout: 1200 },
  { src: "/marca/portada-hoja-2.jpg", timeout: 3000 }, // imagen grande, más tiempo
  { src: "/marca/foto-local.jpg", timeout: 1500 },
  { src: "/productos/lomo-cerdo-crudo.jpg", timeout: 1500 },
];

export default function Preloader({ onReady }: { onReady: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let mounted = true;
    let finished = false;

    const finish = () => {
      if (finished || !mounted) return;
      finished = true;
      setProgress(100);
      window.setTimeout(() => {
        if (mounted) onReady();
      }, 250);
    };

    // 🔥 TIMEOUT DURO: si en 6 segundos no terminó, cerramos igual
    const hardTimeout = window.setTimeout(finish, 6000);

    // Progreso visual suave
    const progressInterval = window.setInterval(() => {
      setProgress((p) => (p < 95 ? p + Math.random() * 8 : p));
    }, 150);

    const waitImg = (src: string, timeout: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        let done = false;

        const finishImg = () => {
          if (done) return;
          done = true;
          window.clearTimeout(t);
          // Si el navegador soporta decode(), esperamos a que esté decodificada
          if (typeof img.decode === "function") {
            img.decode().then(resolve).catch(resolve);
          } else {
            resolve();
          }
        };

        const t = window.setTimeout(finishImg, timeout);
        img.onload = finishImg;
        img.onerror = finishImg;
        img.src = publicAsset(src);
      });

    Promise.all(
      CRITICAL_IMAGES.map(({ src, timeout }) => waitImg(src, timeout))
    ).then(() => {
      window.clearInterval(progressInterval);
      if (!mounted) return;
      finish();
    });

    return () => {
      mounted = false;
      window.clearTimeout(hardTimeout);
      window.clearInterval(progressInterval);
    };
  }, [onReady]);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-[#2b0d0e] via-[#4A1215] to-[#2b0d0e] px-4 text-[#EAE2D6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(201,162,39,0.22),transparent_55%)]" />

      <div className="relative animate-[floatLogo_3s_ease-in-out_infinite]">
        <div className="absolute -inset-5 rounded-full bg-[#C9A227]/25 blur-3xl" />
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-[0_0_40px_rgba(201,162,39,0.45)] sm:h-32 sm:w-32">
          <img
            src={publicAsset("/marca/logo-original.jpg")}
            alt="FriCarnes Gourmet"
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>
      </div>

      <h2 className="relative mt-6 font-display text-2xl text-[#C9A227] sm:text-3xl">
        FriCarnes Gourmet
      </h2>
      <p className="relative mt-1 text-[11px] text-[#EAE2D6]/75 sm:text-xs">
        Preparando tu catálogo navideño...
      </p>

      <div className="relative mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-white/10 sm:w-56">
        <div
          className="h-full bg-gradient-to-r from-[#C9A227] via-[#F5D77A] to-[#C9A227] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="relative mt-2 text-[10px] tracking-[0.2em] text-[#EAE2D6]/60 uppercase">
        {Math.round(progress)}%
      </span>
    </div>
  );
}