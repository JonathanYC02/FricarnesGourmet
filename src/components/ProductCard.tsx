import type { Producto } from "../data/productos";
import { publicAsset } from "../publicAsset";

type Variant = "hero" | "medium" | "large" | "small";

export default function ProductCard({
  producto,
  index,
  variant = "large",
}: {
  producto: Producto;
  index: number;
  variant?: Variant;
}) {
  const num = String(index + 1).padStart(2, "0");

  const gridClass: Record<Variant, string> = {
    hero: "col-span-1 row-span-1",
    medium: "col-span-1 row-span-1",
    large: "col-span-1 row-span-1",
    small: "col-span-1 row-span-1",
  };

  return (
    <div
      className={`group relative flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-md border border-[#C9A227]/60 bg-[#EAE2D6] shadow-md ${gridClass[variant]}`}
    >
      <div className="product-card__image relative flex w-full flex-[0_0_56%] overflow-hidden bg-[#4A1215]/15">
        <img
          src={publicAsset(producto.imagen)}
          alt={producto.nombre}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(event) => {
            const fallback =
              "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1000&auto=format&fit=crop";
            if (event.currentTarget.src !== fallback) {
              event.currentTarget.src = fallback;
            }
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A1215]/70 via-transparent to-transparent" />

        <div className="pointer-events-none absolute inset-x-1.5 top-1.5 z-10 flex min-w-0 items-center justify-between gap-1">
          <span className="product-card__category max-w-[calc(100%-2rem)] min-w-0 truncate whitespace-nowrap rounded-full border border-[#C9A227]/50 bg-[#4A1215]/95 px-2 py-0.5 text-[7px] font-bold tracking-[0.12em] text-[#EAE2D6] uppercase shadow sm:text-[8px]">
            {producto.categoria}
          </span>
          <span className="shrink-0 rounded bg-[#C9A227] px-1.5 py-0.5 font-display text-[10px] font-bold text-[#4A1215] shadow">
            {num}
          </span>
        </div>

        <div className="product-card__price absolute right-1.5 bottom-1.5 z-10 whitespace-nowrap rounded border border-[#4A1215]/20 bg-[#C9A227] px-2 py-0.5 font-display text-xs font-bold text-[#4A1215] shadow-md sm:text-sm">
          {producto.precio}
        </div>
      </div>

      <div className="product-card__details flex min-h-0 w-full flex-1 flex-col overflow-y-auto border-l-4 border-[#4A1215] bg-[#EAE2D6] px-2.5 py-2">
        <div className="shrink-0">
          <h3 className="product-card__title break-words font-display text-sm leading-tight font-bold text-[#4A1215] sm:text-base">
            {producto.nombre}
          </h3>
          <p className="product-card__description mt-0.5 break-words text-[11px] leading-snug text-black/75 sm:text-xs">
            {producto.descripcion}
          </p>
        </div>

        <div className="mt-auto shrink-0 border-t border-[#4A1215]/15 pt-1">
          <span className="product-card__weight block text-[9px] font-semibold tracking-wider text-[#4A1215]/85 uppercase">
            {producto.peso}
          </span>
          {producto.nota && (
            <p className="product-card__note mt-0.5 text-[9px] leading-tight text-[#4A1215]/75 italic">
              {producto.nota}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
