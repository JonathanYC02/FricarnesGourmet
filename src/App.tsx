import { useEffect, useState } from "react";
import FloatingStickers from "./components/FloatingStickers";
import SnowLayer from "./components/SnowLayer";
import BookFlip from "./components/BookFlip";
import Preloader from "./components/Preloader";
import TVBranding from "./components/TVBranding";

export default function App() {
  // Detectar modo TV por URL: ?tv=1
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const tvDesdeURL = params.get("tv") === "1";

  const [modoTV, setModoTV] = useState(tvDesdeURL);
  const [ready, setReady] = useState(false);

  // Safety timeout: si a los 5s el preloader no terminó, forzamos ready
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 5000);
    return () => clearTimeout(t);
  }, []);

  // Si el modo TV se activa por URL, no mostramos preloader ni libro
  if (modoTV) {
    return (
      <>
        <TVBranding />
        {/* Botón discreto para volver al catálogo */}
        <button
          onClick={() => setModoTV(false)}
          className="fixed bottom-4 right-4 z-[80] rounded-full border border-[#C9A227] bg-[#4A1215]/90 px-4 py-2 text-xs font-bold text-[#EAE2D6] shadow-lg hover:bg-[#C9A227] hover:text-[#4A1215] transition"
        >
          ← Volver al catálogo
        </button>
      </>
    );
  }

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#2b0d0e] py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,162,39,0.22),transparent_55%),radial-gradient(circle_at_50%_85%,rgba(74,18,21,0.65),transparent_60%)]" />

      {/* El libro SIEMPRE visible debajo */}
      <section className="relative z-20 flex w-full justify-center">
        <BookFlip />
      </section>

      {/* Preloader encima, se va solo */}
      {!ready && <Preloader onReady={() => setReady(true)} />}

      {/* Botón flotante Modo TV */}
      <button
        onClick={() => setModoTV(true)}
        className="fixed bottom-4 left-4 z-[80] rounded-full border border-[#C9A227] bg-[#4A1215]/90 px-4 py-2 text-xs font-bold text-[#EAE2D6] shadow-lg hover:bg-[#C9A227] hover:text-[#4A1215] transition"
      >
        📺 Modo TV
      </button>

      <FloatingStickers />
      <SnowLayer density={220} />
    </main>
  );
}