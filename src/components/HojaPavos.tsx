import type { Producto } from "../data/productos";
import { publicAsset } from "../publicAsset";

export default function HojaPavos({
  productos,
}: {
  productos: Producto[];
}) {
  return (
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-4 text-[#4A1215]">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 shrink-0">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C9A227]">
          Pavo Estilo FriCarnes Gourmet
        </span>
        <h2 className="mt-1 font-display text-2xl leading-none text-[#4A1215] sm:text-3xl">
          Pavo y Pavita Mr. Pavo
        </h2>
        <p className="mt-1 text-[11px] text-[#4A1215]/80 sm:text-xs">
          Elige tu tamaño y añade el servicio de marinado y horneado.
        </p>
      </div>

      <div className="relative z-10 my-2 grid min-h-0 flex-1 grid-cols-2 gap-3">
        {productos.slice(0, 2).map((producto) => (
          <article
            key={producto.id}
            className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6]"
          >
            <div className="relative h-32 shrink-0 overflow-hidden bg-[#4A1215]/10 sm:h-40">
              <img
                src={publicAsset(producto.imagen)}
                alt={producto.nombre}
                className="h-full w-full object-cover"
                onError={(event) => {
                  const fallback =
                    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop";
                  if (event.currentTarget.src !== fallback) {
                    event.currentTarget.src = fallback;
                  }
                }}
              />
              {producto.precioPorUnidad && (
                <span className="absolute bottom-1.5 left-1.5 rounded-full border border-[#C9A227]/50 bg-[#4A1215]/95 px-2 py-0.5 text-[9px] font-bold text-[#EAE2D6]">
                  {producto.precioPorUnidad}
                </span>
              )}
            </div>

            <div className="flex min-h-0 flex-1 flex-col justify-between p-2.5">
              <div>
                <h3 className="font-display text-sm font-bold leading-tight text-[#4A1215] sm:text-base">
                  {producto.nombre}
                </h3>
                <p className="mt-1 text-[10px] leading-snug text-black/75 sm:text-[11px]">
                  {producto.descripcion}
                </p>
              </div>

              <div className="mt-2 border-t border-[#4A1215]/15 pt-1.5">
                <span className="block text-[8px] font-bold uppercase tracking-wider text-[#4A1215]/75">
                  {producto.etiquetaPrecio || "Servicio"}
                </span>
                <span className="font-display text-xl font-bold leading-none text-[#C9A227]">
                  {producto.precio}
                </span>
                <p className="mt-0.5 text-[8px] leading-tight text-[#4A1215]/75 italic">
                  El precio total depende del peso en crudo de la proteína.
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {productos[2] && (
        <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 rounded-xl border border-[#C9A227]/50 bg-[#4A1215] p-2.5 text-[#EAE2D6]">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#C9A227]/50">
              <img
                src={publicAsset(productos[2].imagen)}
                alt={productos[2].nombre}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-sm font-bold leading-tight text-[#C9A227]">
                {productos[2].nombre}
              </h3>
              <p className="text-[10px] leading-snug text-[#EAE2D6]/85">
                {productos[2].descripcion}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-display text-2xl font-bold text-[#C9A227]">
            {productos[2].precio}
          </span>
        </div>
      )}
    </div>
  );
}
