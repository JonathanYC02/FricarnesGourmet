import type { Producto } from "../data/productos";
import { publicAsset } from "../publicAsset";

export default function HojaTarrinaPavo({
  producto,
}: {
  producto: Producto;
}) {
  return (
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-5 text-[#4A1215]">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 text-center">
        <span className="text-[10px] font-bold tracking-[0.25em] text-[#C9A227] uppercase">
          Pavo Estilo FriCarnes
        </span>
        <h2 className="mt-1 font-display text-2xl text-[#4A1215] sm:text-3xl">
          {producto.nombre}
        </h2>
      </div>

      <div className="relative z-10 my-3 min-h-0 flex-1 overflow-hidden rounded-xl border border-[#C9A227]/60 shadow-md">
        <img
          src={publicAsset(producto.imagen)}
          alt={producto.nombre}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl bg-[#4A1215] p-3 text-[#EAE2D6]">
        <div>
          <p className="text-[10px] text-[#EAE2D6]/80">
            {producto.descripcion}
          </p>
          {producto.nota && (
            <p className="mt-1 text-[9px] text-[#C9A227] italic">
              {producto.nota}
            </p>
          )}
        </div>
        <span className="shrink-0 font-display text-3xl font-bold text-[#C9A227]">
          {producto.precio}
        </span>
      </div>
    </div>
  );
}
