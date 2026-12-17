import { useEffect, useState } from "react";
import { productos } from "../data/productos";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import SnowLayer from "./SnowLayer";
import { publicAsset } from "../publicAsset";

export default function TVBranding() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((prev) => (prev + 1) % productos.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const producto = productos[idx];

  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-gradient-to-br from-[#4A1215] via-[#2b0d0e] to-[#4A1215] text-[#EAE2D6]">
      <SnowLayer density={120} />

      {/* Logo esquina */}
      <div className="absolute left-[4vw] top-[4vh] flex items-center gap-3">
        <div className="h-[8vh] w-[8vh] overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-2xl">
          <img
            src={publicAsset("/marca/logo-original.jpg")}
            alt="FriCarnes Gourmet"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="font-display text-[2.2vw] leading-none text-[#C9A227]">
            FriCarnes Gourmet
          </p>
          <p className="text-[1vw] tracking-[0.3em] text-[#EAE2D6]/70 uppercase">
            Catálogo Navideño 2026
          </p>
        </div>
      </div>

      {/* Imagen principal del producto */}
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="relative h-[70vh] w-[55vw] overflow-hidden rounded-3xl border-4 border-[#C9A227] shadow-[0_0_60px_rgba(201,162,39,0.35)]">
          <img
            key={producto.id}
            src={publicAsset(producto.imagen)}
            alt={producto.nombre}
            className="h-full w-full object-cover transition-opacity duration-1000"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-[2vh]">
            <span className="inline-block rounded-full border border-[#C9A227]/60 bg-[#4A1215]/95 px-[1.5vw] py-[0.5vh] text-[0.9vw] font-bold tracking-[0.2em] text-[#C9A227] uppercase">
              {producto.categoria}
            </span>
          </div>
        </div>
      </div>

      {/* Texto del producto a la derecha */}
      <div className="absolute right-[4vw] top-1/2 w-[30vw] -translate-y-1/2">
        <h1 className="font-display text-[3.8vw] leading-tight text-[#C9A227] drop-shadow">
          {producto.nombre}
        </h1>
        <p className="mt-[1.5vh] text-[1.3vw] leading-snug text-[#EAE2D6]/90">
          {producto.descripcion}
        </p>
        <div className="mt-[2vh] inline-block rounded-full border-2 border-[#C9A227] bg-[#4A1215]/85 px-[2vw] py-[1vh]">
          <span className="font-display text-[2.2vw] font-bold text-[#C9A227]">
            {producto.precio}
          </span>
        </div>
        <p className="mt-[1vh] text-[1vw] italic text-[#EAE2D6]/70">
          {producto.nota}
        </p>
      </div>

      {/* Aviso inferior */}
      <div className="absolute bottom-[4vh] left-1/2 -translate-x-1/2 rounded-full border-2 border-[#C9A227] bg-[#4A1215]/95 px-[3vw] py-[1vh] text-[1.1vw] font-bold text-[#EAE2D6] shadow-[0_0_30px_rgba(201,162,39,0.4)]">
        🎄 Pedidos Navidad hasta el {branding.fechas.navidad} · Fin de Año hasta el {branding.fechas.finDeAnio} · Pide por WhatsApp: {contacto.whatsapp}
      </div>
    </main>
  );
}