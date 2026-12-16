import { useEffect, useState } from "react";
import { publicAsset } from "../publicAsset";

interface ImagenProducto {
  src: string;
  alt: string;
  etiqueta: string;
}

interface HojaProductoEstrellaProps {
  titulo: string;
  descripcion: string;
  precio: string;
  notaPrecio?: string;
  rendimiento: string;
  imagenes: ImagenProducto[];
  numero?: string;
}

export default function HojaProductoEstrella({
  titulo,
  descripcion,
  precio,
  notaPrecio = "Valor aproximado según peso del producto",
  rendimiento,
  imagenes,
  numero,
}: HojaProductoEstrellaProps) {
  const [indiceActivo, setIndiceActivo] = useState(0);
  const indiceVisible =
    imagenes.length > 0 ? indiceActivo % imagenes.length : 0;
  const imagenVisible = imagenes[indiceVisible];

  useEffect(() => {
    if (imagenes.length < 2) return;

    const intervalId = window.setInterval(() => {
      setIndiceActivo((indice) => (indice + 1) % imagenes.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [imagenes.length]);

  return (
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-3 text-[#4A1215] sm:p-5">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 flex items-start justify-between border-b border-[#4A1215]/20 pb-1.5 sm:pb-2">
        <h2 className="font-display text-xl leading-tight font-bold text-[#4A1215] sm:text-2xl">
          {titulo}
        </h2>
        {numero && (
          <span className="ml-2 shrink-0 font-display text-lg font-bold text-[#C9A227] sm:text-xl">
            {numero}
          </span>
        )}
      </div>

      <div className="relative z-10 my-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border border-[#C9A227]/60 bg-[#4A1215]/5 shadow-md sm:my-3">
        {imagenes.map((imagen, indice) => (
          <img
            key={imagen.src}
            src={publicAsset(imagen.src)}
            alt={imagen.alt}
            loading="eager"
            decoding="async"
            aria-hidden={indice !== indiceVisible}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              indice === indiceVisible ? "opacity-100" : "opacity-0"
            }`}
            draggable={false}
          />
        ))}
        {imagenVisible && (
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pt-6 pb-2 text-center text-[10px] font-semibold text-white sm:pt-8 sm:pb-3 sm:text-xs">
            {imagenVisible.etiqueta}
          </span>
        )}
      </div>

      <p className="relative z-10 text-[11px] leading-relaxed text-[#4A1215]/90 sm:text-sm">
        {descripcion}
      </p>

      <div className="relative z-10 mt-2 flex items-center justify-between gap-2 rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6] p-2 sm:mt-3 sm:gap-3 sm:p-3">
        <div className="min-w-0">
          <span className="block text-[8px] font-bold tracking-widest text-[#4A1215]/70 uppercase sm:text-[10px]">
            Precio aproximado
          </span>
          <span className="whitespace-nowrap font-display text-lg font-bold text-[#4A1215] sm:text-2xl">
            {precio}
          </span>
          <p className="mt-0.5 text-[8px] text-[#4A1215]/70 italic sm:text-[10px]">
            {notaPrecio}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="block text-[8px] font-bold tracking-widest text-[#C9A227] uppercase sm:text-[10px]">
            Rendimiento
          </span>
          <span className="font-display text-sm font-bold text-[#4A1215] sm:text-base">
            {rendimiento}
          </span>
        </div>
      </div>
    </div>
  );
}