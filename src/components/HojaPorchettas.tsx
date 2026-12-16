import { useEffect, useState } from "react";
import { publicAsset } from "../publicAsset";

interface FotoPorchetta {
  src: string;
  etiqueta: string;
}

interface PorchettaItem {
  nombre: string;
  descripcion: string;
  precio: string;
  rendimiento: string;
  imagen: string;
  imagenes?: FotoPorchetta[];
  videoSrc?: string;
  videoPoster?: string;
}

interface HojaPorchettasProps {
  numero: string;
  titulo: string;
  subtitulo: string;
  items: PorchettaItem[];
}

function CarruselPorchetta({
  nombre,
  imagenes,
  videoSrc,
  videoPoster,
}: {
  nombre: string;
  imagenes: FotoPorchetta[];
  videoSrc?: string;
  videoPoster?: string;
}) {
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [videoVisible, setVideoVisible] = useState(false);
  const indiceVisible = indiceActivo % imagenes.length;

  useEffect(() => {
    if (videoVisible || imagenes.length < 2) return;

    const intervalId = window.setInterval(() => {
      setIndiceActivo((indice) => (indice + 1) % imagenes.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [imagenes.length, videoVisible]);

  return (
    <div className="relative mb-2 h-44 min-h-[170px] w-full shrink-0 overflow-hidden rounded-lg border border-[#C9A227]/60 bg-[#4A1215]/10 sm:h-52">
      {videoVisible && videoSrc ? (
        <>
          <video
            src={publicAsset(videoSrc)}
            poster={videoPoster ? publicAsset(videoPoster) : undefined}
            title={`Video de ${nombre}`}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            onEnded={() => setVideoVisible(false)}
          />
          <button
            type="button"
            aria-label={`Volver a las fotos de ${nombre}`}
            onClick={() => setVideoVisible(false)}
            className="absolute right-2 top-2 rounded-full bg-[#4A1215]/90 px-2.5 py-1 text-[10px] font-bold text-[#EAE2D6] shadow sm:text-xs"
          >
            Fotos
          </button>
        </>
      ) : (
        <>
          {imagenes.map((imagen, indice) => (
            <div
              key={imagen.src}
              aria-hidden={indice !== indiceVisible}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                indice === indiceVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={publicAsset(imagen.src)}
                alt={`${nombre}${imagen.etiqueta ? `: ${imagen.etiqueta}` : ""}`}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(event) => {
                  const fallback =
                    "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1000&auto=format&fit=crop";
                  if (event.currentTarget.src !== fallback) {
                    event.currentTarget.src = fallback;
                  }
                }}
                draggable={false}
              />
              {imagen.etiqueta && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pt-6 pb-2 text-center text-[10px] font-semibold text-white sm:text-xs">
                  {imagen.etiqueta}
                </span>
              )}
            </div>
          ))}
          {videoSrc && (
            <button
              type="button"
              aria-label={`Reproducir video de ${nombre}`}
              onClick={() => setVideoVisible(true)}
              className="absolute right-2 top-2 rounded-full bg-[#4A1215]/90 px-2.5 py-1 text-[10px] font-bold text-[#EAE2D6] shadow sm:text-xs"
            >
              ▶ Video
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default function HojaPorchettas({
  numero,
  titulo,
  subtitulo,
  items,
}: HojaPorchettasProps) {
  return (
    <div className="book-page relative flex h-full w-full flex-col overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-4 text-[#4A1215] sm:p-5">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 mb-2 flex shrink-0 items-start justify-between gap-2 border-b border-[#4A1215]/20 pb-2">
        <h2 className="font-display text-lg leading-tight font-bold sm:text-xl">
          {titulo}
        </h2>
        <span className="shrink-0 font-display text-xl font-bold text-[#C9A227]">
          {numero}
        </span>
      </div>

      <p className="relative z-10 mb-3 shrink-0 text-xs leading-relaxed text-[#4A1215]/80">
        {subtitulo}
      </p>

      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 grid-rows-1 gap-3">
        {items.map((item) => (
          <article
            key={item.nombre}
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6] p-2.5 shadow-sm"
          >
            <CarruselPorchetta
              nombre={item.nombre}
              videoSrc={item.videoSrc}
              videoPoster={item.videoPoster}
              imagenes={
                item.imagenes?.length
                  ? item.imagenes
                  : [{ src: item.imagen, etiqueta: "" }]
              }
            />

            <div className="flex min-h-0 flex-1 flex-col justify-between">
              <div className="min-h-0 overflow-hidden">
                <h3 className="font-display text-base leading-tight font-bold text-[#4A1215] sm:text-lg">
                  {item.nombre}
                </h3>
                <p className="mt-1 text-[11px] leading-snug text-black/75 sm:text-xs">
                  {item.descripcion}
                </p>
              </div>

              <div className="mt-1.5 flex shrink-0 items-baseline justify-between gap-2 border-t border-[#4A1215]/15 pt-1.5">
                <span className="text-[9px] font-bold tracking-wider text-[#4A1215]/75 uppercase">
                  {item.rendimiento}
                </span>
                <span className="shrink-0 whitespace-nowrap font-display text-lg font-bold text-[#4A1215]">
                  {item.precio}
                </span>
              </div>
              <p className="-mt-0.5 text-[9px] leading-tight text-[#4A1215]/70 italic">
                Valor aproximado — varía según el peso del producto
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
