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
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-5 text-[#4A1215]">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 flex items-start justify-between border-b border-[#4A1215]/20 pb-2">
        <h2 className="font-display text-2xl leading-tight font-bold text-[#4A1215] sm:text-3xl">
          {titulo}
        </h2>
        {numero && (
          <span className="ml-2 shrink-0 font-display text-xl font-bold text-[#C9A227]">
            {numero}
          </span>
        )}
      </div>

      <div className="relative z-10 my-3 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border border-[#C9A227]/60 bg-[#4A1215]/5 shadow-md">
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
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pt-8 pb-3 text-center text-xs font-semibold text-white">
            {imagenVisible.etiqueta}
          </span>
        )}
      </div>

      <p className="relative z-10 text-xs leading-relaxed text-[#4A1215]/90 sm:text-sm">
        {descripcion}
      </p>

      <div className="relative z-10 mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6] p-3">
        <div className="min-w-0">
          <span className="block text-[10px] font-bold tracking-widest text-[#4A1215]/70 uppercase">
            Precio aproximado
          </span>
          <span className="whitespace-nowrap font-display text-xl font-bold text-[#4A1215] sm:text-2xl">
            {precio}
          </span>
          <p className="mt-0.5 text-[10px] text-[#4A1215]/70 italic">
            {notaPrecio}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="block text-[10px] font-bold tracking-widest text-[#C9A227] uppercase">
            Rendimiento
          </span>
          <span className="font-display text-base font-bold text-[#4A1215]">
            {rendimiento}
          </span>
        </div>
      </div>
    </div>
  );
}
