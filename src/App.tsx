import { useState } from "react";
import FloatingStickers from "./components/FloatingStickers";
import SnowLayer from "./components/SnowLayer";
import BookFlip from "./components/BookFlip";
import Preloader from "./components/Preloader";

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#2b0d0e] py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,162,39,0.22),transparent_55%),radial-gradient(circle_at_50%_85%,rgba(74,18,21,0.65),transparent_60%)]" />

      {!ready && <Preloader onReady={() => setReady(true)} />}

      <section
        className={`relative z-20 flex w-full justify-center transition-opacity duration-700 ${
          ready ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <BookFlip />
      </section>

      <FloatingStickers />
      <SnowLayer density={220} />
    </main>
  );
}