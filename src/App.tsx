import SnowLayer from "./components/SnowLayer";
import BookFlip from "./components/BookFlip";
import { productos } from "./data/productos";

export default function App() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#2b0d0e] py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,162,39,0.22),transparent_55%),radial-gradient(circle_at_50%_85%,rgba(92,26,27,0.65),transparent_60%)]" />
      <section className="relative z-10 flex w-full justify-center">
        <BookFlip productos={productos} />
      </section>
      <SnowLayer density={220} />
    </main>
  );
}
