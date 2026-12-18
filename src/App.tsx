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
  const modoTV = params.get("tv") === "1";

  const [ready, setReady] = useState(false);

  // Safety timeout: si a los 5s el preloader no terminó, forzamos ready
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 5000);
    return () => clearTimeout(t);
  }, []);

  // Si es modo TV, mostramos solo el TVBranding (sin preloader ni libro)
  if (modoTV) {
    return <TVBranding />;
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

      <FloatingStickers />
      <SnowLayer density={220} />
    </main>
  );
}