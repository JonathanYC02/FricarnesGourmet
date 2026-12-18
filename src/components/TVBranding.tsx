import { useEffect, useState } from "react";
import { productos } from "../data/productos";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import SnowLayer from "./SnowLayer";
import { publicAsset } from "../publicAsset";

export default function TVBranding() {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 6500;
    const tick = 100;
    const steps = duration / tick;
    let step = 0;

    const progressId = setInterval(() => {
      step = (step + 1) % (steps + 1);
      setProgress((step / steps) * 100);
    }, tick);

    const productId = setInterval(() => {
      setIdx((prev) => (prev + 1) % productos.length);
    }, duration);

    return () => {
      clearInterval(progressId);
      clearInterval(productId);
    };
  }, []);

  const producto = productos[idx];

  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-gradient-to-br from-[#4A1215] via-[#2b0d0e] to-[#4A1215] text-[#EAE2D6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,162,39,0.28),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(123,30,30,0.7),transparent_55%)]" />

      <SnowLayer density={110} />

      {/* Logo grande esquina superior izquierda */}
      <div className="absolute left-[3vw] top-[3vh] z-20 flex items-center gap-3">
        <div className="h-[10vh] w-[10vh] overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-[0_0_35px_rgba(201,162,39,0.55)]">
          <img
            src={publicAsset("/marca/logo-original.jpg")}
            alt="FriCarnes Gourmet"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="font-display text-[2.6vw] leading-none text-[#C9A227]">
            FriCarnes Gourmet
          </p>
          <p className="text-[1.1vw] tracking-[0.35em] text-[#EAE2D6]/70 uppercase">
            Catálogo Navideño {branding.anio}
          </p>
        </div>
      </div>

      {/* Imagen del producto a la izquierda con marco premium */}
      <div className="relative z-10 flex h-full w-[62vw] items-center justify-center pl-[4vw]">
        <div className="relative h-[70vh] w-[54vw] overflow-hidden rounded-3xl border-4 border-[#C9A227] shadow-[0_0_70px_rgba(201,162,39,0.45)] bg-black/30">
          <img
            key={producto.id}
            src={publicAsset(producto.imagen)}
            alt={producto.nombre}
            className="h-full w-full object-cover"
            style={{
              animation: "zoomFade 6.5s ease-in-out infinite",
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1200&auto=format&fit=crop";
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          <div className="absolute bottom-[2vh] left-[2vw]">
            <span className="inline-block rounded-full border border-[#C9A227]/70 bg-[#4A1215]/95 px-[1.5vw] py-[0.5vh] text-[1vw] font-bold tracking-[0.2em] text-[#C9A227] uppercase shadow-lg">
              {producto.categoria}
            </span>
          </div>
        </div>
      </div>

      {/* Texto del producto a la derecha */}
      <div
        key={`text-${producto.id}`}
        className="relative z-10 flex h-full w-[38vw] flex-col justify-center pr-[4vw]"
        style={{ animation: "fadeIn 0.8s ease-out" }}
      >
        <h1 className="font-display text-[4vw] leading-[1.1] text-[#C9A227] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
          {producto.nombre}
        </h1>
        <p className="mt-[2vh] text-[1.4vw] leading-snug text-[#EAE2D6]/90">
          {producto.descripcion}
        </p>
        <div className="mt-[3vh] inline-block self-start rounded-2xl border-2 border-[#C9A227] bg-[#4A1215]/90 px-[2.5vw] py-[1.2vh] shadow-[0_0_25px_rgba(201,162,39,0.4)]">
          <span className="font-display text-[2.6vw] font-bold text-[#C9A227]">
            {producto.precio}
          </span>
        </div>
        {producto.nota && (
          <p className="mt-[1vh] text-[1vw] italic text-[#EAE2D6]/75">
            {producto.nota}
          </p>
        )}

        {/* Barra de progreso del carrusel */}
        <div className="mt-[3vh] h-[0.6vh] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#C9A227] via-[#F5D77A] to-[#C9A227] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Aviso inferior */}
      <div className="absolute bottom-[3vh] left-1/2 z-20 -translate-x-1/2 rounded-2xl border-2 border-[#C9A227] bg-[#4A1215]/95 px-[3vw] py-[1.2vh] text-center shadow-[0_0_30px_rgba(201,162,39,0.45)]">
        <p className="text-[1.1vw] font-bold tracking-wider text-[#EAE2D6]">
          🎄 Pedidos Navidad hasta el {branding.fechas.navidad} · Fin de Año hasta el {branding.fechas.finDeAnio}
        </p>
        <p className="mt-[0.5vh] text-[1vw] text-[#C9A227]">
          📲 Pide por WhatsApp: <span className="font-bold">{contacto.telefonoVisible}</span>
        </p>
      </div>
    </main>
  );
}