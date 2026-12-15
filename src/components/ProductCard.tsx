import type { Producto } from "../data/productos";

type Variant = "hero" | "medium" | "large" | "small";

export default function ProductCard({
  producto,
  index,
  variant = "medium",
}: {
  producto: Producto;
  index: number;
  variant?: Variant;
}) {
  const num = String(index + 1).padStart(2, "0");

  const gridClass: Record<Variant, string> = {
    hero: "col-span-1 row-span-1 sm:row-span-2",
    medium: "col-span-1 row-span-1",
    large: "h-full w-full",
    small: "col-span-1 row-span-1",
  };
  const titleClass: Record<Variant, string> = {
    hero: "text-lg sm:text-xl",
    large: "text-sm sm:text-base",
    medium: "text-sm sm:text-base",
    small: "text-[11px] sm:text-xs",
  };
  const isSmall = variant === "small";

  return (
    <div
      className={`group relative flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-md border border-[#5C1A1B]/25 bg-[#F3EADB] shadow-md ${gridClass[variant]}`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          isSmall ? "h-[38%] shrink-0" : "min-h-0 flex-1"
        }`}
      >
        <img
          src={producto.imagen}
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b0d0e]/80 via-transparent to-transparent" />
        <span className="absolute top-1.5 left-1.5 rounded-full bg-[#5C1A1B]/90 px-1.5 py-0.5 text-[7px] font-bold tracking-[0.15em] text-[#F3EADB] uppercase sm:text-[8px]">
          {producto.categoria}
        </span>
        <span className="absolute right-2 bottom-1.5 font-display text-base font-bold text-[#C9A227] drop-shadow sm:text-lg">
          {num}
        </span>
      </div>

      <div
        className={`flex shrink-0 flex-col justify-between border-l-2 border-[#5C1A1B] bg-[#F3EADB] ${
          isSmall ? "p-1.5" : "p-2"
        }`}
      >
        <div>
          <h3
            className={`line-clamp-2 font-display leading-tight text-[#5C1A1B] ${titleClass[variant]}`}
          >
            {producto.nombre}
          </h3>
          <p
            className={`mt-0.5 leading-snug text-black/65 ${
              isSmall ? "line-clamp-2 text-[9px]" : "line-clamp-2 text-[10px]"
            }`}
          >
            {producto.descripcion}
          </p>
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-1 border-t border-[#5C1A1B]/15 pt-1">
          <div className="min-w-0">
            <span className="block truncate text-[8px] tracking-wider text-black/45 uppercase">
              {producto.peso}
            </span>
            <span className="whitespace-nowrap font-display text-sm font-bold text-[#5C1A1B] sm:text-base">
              ${producto.precio.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
