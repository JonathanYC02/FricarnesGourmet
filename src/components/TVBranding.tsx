import { useEffect, useState } from "react";
import { productos } from "../data/productos";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import SnowLayer from "./SnowLayer";
import { publicAsset } from "../publicAsset";

const PRODUCTOS_POR_PAGINA = 6;
const TIEMPO_ROTACION = 12000;

export default function TVBranding() {
  const [pagina, setPagina] = useState(0);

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

  return (
    <main className="relative flex h-screen w-screen flex-col overflow-hidden bg-gradient-to-br from-[#4A1215] via-[#2b0d0e] to-[#4A1215] text-[#EAE2D6]">
      {/* Fondo con luces */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,162,39,0.25),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(123,30,30,0.65),transparent_55%)]" />

      {/* Nieve */}
      <SnowLayer density={90} />

      {/* HEADER */}
      <header className="relative z-10 flex shrink-0 items-center justify-between px-[3vw] pt-[2vh] pb-[1.2vh]">
        <div className="flex items-center gap-3">
          <div className="h-[7vh] w-[7vh] overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-[0_0_25px_rgba(201,162,39,0.55)]">
            <img
              src={publicAsset("/marca/logo-original.jpg")}
              alt="FriCarnes Gourmet"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-display text-[1.9vw] leading-none text-[#C9A227]">
              FriCarnes Gourmet
            </p>
            <p className="text-[0.8vw] tracking-[0.35em] text-[#EAE2D6]/70 uppercase">
              Catálogo Navideño {branding.anio}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#C9A227]/50 bg-black/40 px-[1.5vw] py-[0.4vh]">
          <span className="text-[0.8vw] font-bold text-[#C9A227] uppercase tracking-widest">
            Página {pagina + 1} / {totalPaginas}
          </span>
        </div>
      </header>

      {/* GRID DE PRODUCTOS */}
      <section className="relative z-10 grid flex-1 grid-cols-3 grid-rows-2 gap-[1vw] px-[3vw] pb-[1vh] min-h-0">
        {productosPagina.map((producto) => (
          <article
            key={producto.id}
            className="flex min-h-0 flex-col overflow-hidden rounded-xl border-2 border-[#C9A227]/60 bg-[#F5EFE6] shadow-[0_0_15px_rgba(201,162,39,0.25)]"
          >
            {/* Imagen */}
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#4A1215]/10">
              <img
                src={publicAsset(producto.imagen)}
                alt={producto.nombre}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-x-0 top-0 flex justify-start p-[0.6vw]">
                <span className="rounded-full border border-[#C9A227]/70 bg-[#4A1215]/90 px-[0.7vw] py-[0.2vh] text-[0.6vw] font-bold uppercase tracking-wider text-[#C9A227]">
                  {producto.categoria}
                </span>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>

            {/* Texto y precio */}
            <div className="bg-[#EAE2D6] px-[0.8vw] py-[0.6vh] flex flex-col justify-between shrink-0">
              <div>
                <h3 className="font-display text-[1.05vw] leading-tight font-bold text-[#4A1215]">
                  {producto.nombre}
                </h3>
                <p className="mt-[0.2vh] text-[0.65vw] leading-snug text-black/70 line-clamp-2">
                  {producto.descripcion}
                </p>
              </div>
              <div className="mt-[0.4vh] flex items-baseline justify-between">
                <span className="font-display text-[1.25vw] font-bold text-[#C9A227]">
                  {producto.precio}
                </span>
                <span className="text-[0.55vw] text-[#4A1215]/70 italic">
                  {producto.peso}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* BANNER INFERIOR */}
      <footer className="relative z-10 flex shrink-0 items-center justify-center gap-[1.5vw] border-t-2 border-[#C9A227]/50 bg-[#4A1215]/95 px-[2vw] py-[0.8vh]">
        <span className="text-[0.85vw] font-bold tracking-wider text-[#EAE2D6]">
          🎄 Pedidos Navidad hasta el {branding.fechas.navidad} · Fin de Año hasta el {branding.fechas.finDeAnio}
        </span>
        <span className="text-[0.85vw] font-bold text-[#C9A227]">
          📲 WhatsApp: {contacto.telefonoVisible}
        </span>
      </footer>
    </main>
  );
}