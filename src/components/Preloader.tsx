import { useEffect, useState } from "react";
import { publicAsset } from "../publicAsset";

const CRITICAL_IMAGES = [
  "/marca/logo-original.jpg",
  "/marca/portada-hoja-2.png",
  "/marca/foto-local.jpg",
  "/productos/lomo-cerdo-crudo.jpg",
  "/productos/lomo-cerdo-cocido.jpg",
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
      }, 350);
    };

    const progressInterval = window.setInterval(() => {
      setProgress((p) => (p < 90 ? p + Math.random() * 10 : p));
    }, 150);

    // Precarga explícita de imágenes críticas con new Image()
    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        let done = false;
        const finishImg = () => {
          if (done) return;
          done = true;
          window.clearTimeout(timer);
          resolve();
        };
        const timer = window.setTimeout(finishImg, 2500);
        img.onload = finishImg;
        img.onerror = finishImg;
        img.src = publicAsset(src);
      });

    // Espera a las imágenes críticas + las del DOM actual
    const waitDomImage = (img: HTMLImageElement) =>
      new Promise<void>((resolve) => {
        if (img.complete && img.naturalWidth > 0) return resolve();
        let done = false;
        const finishImg = () => {
          if (done) return;
          done = true;
          window.clearTimeout(timer);
          resolve();
        };
        const timer = window.setTimeout(finishImg, 1500);
        img.addEventListener("load", finishImg, { once: true });
        img.addEventListener("error", finishImg, { once: true });
      });

    const run = async () => {
      await new Promise((r) => window.setTimeout(r, 100));

      const criticalPromises = CRITICAL_IMAGES.map(preloadImage);
      const domImages = Array.from(document.images).map(waitDomImage);

      const globalTimeout = new Promise<void>((resolve) =>
        window.setTimeout(resolve, 5000)
      );

      await Promise.race([
        Promise.all([...criticalPromises, ...domImages]),
        globalTimeout,
      ]);

      window.clearInterval(progressInterval);
      if (!mounted) return;

      setProgress(100);
      window.setTimeout(finish, 300);
    };

    run();

    return () => {
      mounted = false;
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