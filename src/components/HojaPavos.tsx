import type { Producto } from "../data/productos";
import { publicAsset } from "../publicAsset";

export default function HojaPavos({
  productos,
}: {
  productos: Producto[];
}) {
  return (
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-3 text-[#4A1215] sm:p-4">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 shrink-0">
        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#C9A227] sm:text-[10px]">
          Pavo Estilo FriCarnes Gourmet
        </span>
        <h2 className="mt-1 font-display text-xl leading-none text-[#4A1215] sm:text-2xl">
          Pavo y Pavita Mr. Pavo
        </h2>
        <p className="mt-1 text-[10px] text-[#4A1215]/80 sm:text-[11px]">
          Elige tu tamaño y añade el servicio de marinado y horneado.
        </p>
      </div>

      <div className="relative z-10 my-2 grid min-h-0 flex-1 grid-cols-2 gap-2 sm:gap-3">
        {productos.slice(0, 2).map((producto) => {
          // Separar el nombre del peso (ej. "Pavita Mr. Pavo (6–7 kg)" → "Pavita Mr. Pavo")
          const nombreSinPeso = producto.nombre.replace(/\s*\(.*?\)\s*/g, "").trim();
          const pesoTexto = producto.nombre.match(/\(.*?\)/)?.[0] || "";

          return (
            <article
              key={producto.id}
              className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6]"
            >
              <div className="relative min-h-0 flex-1 overflow-hidden bg-[#4A1215]/10">
                <img
                  src={publicAsset(producto.imagen)}
                  alt={producto.nombre}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(event) => {
                    const fallback =
                      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=800&auto=format&fit=crop";
                    if (event.currentTarget.src !== fallback) {
                      event.currentTarget.src = fallback;
                    }
                  }}
                />
                {producto.precioPorUnidad && (
                  <span className="absolute bottom-1.5 left-1.5 rounded-full border border-[#C9A227]/50 bg-[#4A1215]/95 px-2 py-0.5 text-[8px] font-bold text-[#EAE2D6] sm:text-[9px]">
                    {producto.precioPorUnidad}
                  </span>
                )}
              </div>

              <div className="shrink-0 p-2 sm:p-2.5">
                <div>
                  <h3 className="font-display text-[13px] font-bold leading-tight text-[#4A1215] sm:text-sm">
                    {nombreSinPeso}
                  </h3>
                  {pesoTexto && (
                    <span className="mt-0.5 inline-block whitespace-nowrap text-[10px] font-semibold text-[#4A1215]/75 sm:text-[11px]">
                      {pesoTexto}
                    </span>
                  )}
                  <p className="mt-0.5 text-[9px] leading-snug text-black/75 sm:text-[10px] line-clamp-3">
                    {producto.descripcion}
                  </p>
                </div>

                <div className="mt-1.5 border-t border-[#4A1215]/15 pt-1.5">
                  <span className="block text-[7px] font-bold uppercase tracking-wider text-[#4A1215]/75 sm:text-[8px]">
                    {producto.etiquetaPrecio || "Servicio"}
                  </span>
                  <span className="whitespace-nowrap font-display text-lg font-bold leading-none text-[#C9A227] sm:text-xl">
                    {producto.precio} adicional
                  </span>
                  <p className="mt-0.5 text-[7px] leading-tight text-[#4A1215]/75 italic sm:text-[8px]">
                    El precio total depende del peso en crudo de la proteína.
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}