import { useEffect, useState } from "react";
import { productos } from "../data/productos";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import SnowLayer from "./SnowLayer";
import { publicAsset } from "../publicAsset";

const PRODUCTOS_POR_PAGINA = 6;
const TIEMPO_ROTACION = 12000;

const BADGES: Record<string, string> = {
  "lomo-cerdo-relleno": "🔥 MÁS VENDIDO",
  "porchetta-frutos-secos": "⭐ PREMIUM",
  "porchetta-bosque": "🌿 NUEVO",
  "pavita-mr-pavo-6-7kg": "🎁 IDEAL FAMILIA",
  "pavo-mr-pavo-10-12kg": "👑 GRANDE",
  "tarrina-pavo-1l": "🍗 GRATIS GRAVY",
  "pierna-cerdo-8-10kg": "🔥 TOP",
  "bandeja-filet-mignon-res": "🥩 GOURMET",
  "bandeja-filet-mignon-pollo": "🍗 LIGERO",
  "salsa-champinones": "🍄 $10",
  "salsa-ciruela": "🍑 $10",
};

export default function TVBranding() {
  const [pagina, setPagina] = useState(0);
  const [avisoIdx, setAvisoIdx] = useState(0);

  const totalPaginas = Math.ceil(productos.length / PRODUCTOS_POR_PAGINA);
  const productosPagina = productos.slice(
    pagina * PRODUCTOS_POR_PAGINA,
    (pagina + 1) * PRODUCTOS_POR_PAGINA
  );

  useEffect(() => {
    const id = setInterval(() => {
      setPagina((prev) => (prev + 1) % totalPaginas);
    }, TIEMPO_ROTACION);
    return () => clearInterval(id);
  }, [totalPaginas]);

  useEffect(() => {
    const id = setInterval(() => {
      setAvisoIdx((prev) => (prev + 1) % branding.avisosMarketing.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="relative flex h-screen w-screen flex-col overflow-hidden bg-gradient-to-br from-[#5C1418] via-[#2b0d0e] to-[#5C1418] text-[#EAE2D6]">
      {/* Fondo con luces cálidas */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(201,162,39,0.35),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(123,30,30,0.8),transparent_55%),radial-gradient(circle_at_50%_50%,rgba(245,215,122,0.12),transparent_60%)]" />
      <SnowLayer density={110} />

      {/* HEADER */}
      <header className="relative z-10 flex shrink-0 items-center justify-between px-[3vw] pt-[2vh] pb-[1vh]">
        <div className="flex items-center gap-3">
          <div className="h-[7.5vh] w-[7.5vh] overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-[0_0_35px_rgba(201,162,39,0.75)] animate-pulse">
            <img
              src={publicAsset("/marca/logo-original.jpg")}
              alt="FriCarnes Gourmet"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-display text-[2vw] leading-none text-[#F5D77A] drop-shadow-[0_2px_10px_rgba(201,162,39,0.7)]">
              FriCarnes Gourmet
            </p>
            <p className="text-[0.8vw] tracking-[0.35em] text-[#EAE2D6]/80 uppercase">
              Catálogo Navideño {branding.anio}
            </p>
          </div>
        </div>

        {/* Puntitos de página */}
        <div className="flex items-center gap-[0.5vw]">
          {Array.from({ length: totalPaginas }).map((_, i) => (
            <span
              key={i}
              className={`h-[0.9vh] w-[0.9vh] rounded-full transition-all ${
                i === pagina
                  ? "bg-[#F5D77A] shadow-[0_0_10px_rgba(245,215,122,0.9)] scale-125"
                  : "bg-[#EAE2D6]/30"
              }`}
            />
          ))}
        </div>
      </header>

      {/* GRID DE PRODUCTOS */}
      <section className="relative z-10 grid flex-1 grid-cols-3 grid-rows-2 gap-[1vw] px-[3vw] pb-[0.8vh] min-h-0">
        {productosPagina.map((producto) => (
          <article
            key={producto.id}
            className="group relative flex min-h-0 flex-col overflow-hidden rounded-2xl border-2 border-[#C9A227]/70 bg-[#F5EFE6] shadow-[0_0_25px_rgba(201,162,39,0.35)] hover:shadow-[0_0_45px_rgba(245,215,122,0.6)] transition-shadow"
          >
            {/* Imagen */}
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#4A1215]/10">
              <img
                src={publicAsset(producto.imagen)}
                alt={producto.nombre}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop";
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Badge superior */}
              {BADGES[producto.id] && (
                <span className="absolute top-[0.7vw] left-[0.7vw] rounded-full border border-[#F5D77A] bg-[#7B1E1E] px-[0.8vw] py-[0.25vh] text-[0.65vw] font-bold uppercase tracking-wider text-[#F5D77A] shadow-[0_0_15px_rgba(245,215,122,0.6)] animate-pulse">
                  {BADGES[producto.id]}
                </span>
              )}
            </div>

            {/* Texto y precio */}
            <div className="flex shrink-0 flex-col justify-between bg-[#EAE2D6] px-[0.8vw] py-[0.6vh]">
              <div>
                <h3 className="font-display text-[1.05vw] leading-tight font-bold text-[#4A1215]">
                  {producto.nombre}
                </h3>
                <p className="mt-[0.2vh] line-clamp-2 text-[0.65vw] leading-snug text-black/75">
                  {producto.descripcion}
                </p>
              </div>
              <div className="mt-[0.5vh] flex items-baseline justify-between">
                <span className="font-display text-[1.35vw] font-bold text-[#C9A227] drop-shadow-[0_0_8px_rgba(201,162,39,0.6)]">
                  {producto.precio}
                </span>
                <span className="text-[0.6vw] text-[#4A1215]/70 italic">
                  {producto.peso}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* TICKER DE AVISOS */}
      <div className="relative z-10 flex shrink-0 items-center justify-center border-t-2 border-[#C9A227]/50 bg-[#4A1215]/95 px-[2vw] py-[0.5vh]">
        <span className="truncate text-[0.85vw] font-bold tracking-wider text-[#F5D77A]">
          {branding.avisosMarketing[avisoIdx]}
        </span>
      </div>

      {/* BANNER INFERIOR */}
      <footer className="relative z-10 flex shrink-0 items-center justify-center gap-[1.5vw] bg-[#4A1215] px-[2vw] py-[0.7vh]">
        <span className="text-[0.85vw] font-bold tracking-wider text-[#EAE2D6]">
          🎄 Pedidos Navidad hasta el {branding.fechas.navidad} · Fin de Año hasta el {branding.fechas.finDeAnio}
        </span>
        <span className="rounded-full border border-[#F5D77A] bg-[#C9A227] px-[1.2vw] py-[0.4vh] text-[0.85vw] font-bold text-[#4A1215] shadow-[0_0_15px_rgba(245,215,122,0.7)]">
          📲 WhatsApp: {contacto.telefonoVisible}
        </span>
      </footer>
    </main>
  );
}  