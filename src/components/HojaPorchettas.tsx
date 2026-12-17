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
    if (videoVisible) return;

    if (videoSrc && imagenes.length === 1) {
      const timeoutId = window.setTimeout(() => setVideoVisible(true), 4500);
      return () => window.clearTimeout(timeoutId);
    }

    if (imagenes.length < 2) return;

    const intervalId = window.setInterval(() => {
      setIndiceActivo((indice) => (indice + 1) % imagenes.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [imagenes.length, videoVisible]);

  return (
    <div className="relative mb-2 flex-1 min-h-[150px] w-full shrink-0 overflow-hidden rounded-lg border border-[#C9A227]/60 bg-[#4A1215]/10">
      {videoVisible && videoSrc ? (
        <video
          src={publicAsset(videoSrc)}
          poster={videoPoster ? publicAsset(videoPoster) : undefined}
          title={`Video de ${nombre}`}
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          onClick={(event) => event.preventDefault()}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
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
                loading="eager"
                decoding="async"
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
    <div className="book-page relative flex h-full w-full flex-col overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-3 text-[#4A1215] sm:p-5">
      <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

      <div className="relative z-10 mb-2 flex shrink-0 items-start justify-between gap-2 border-b border-[#4A1215]/20 pb-2">
        <h2 className="font-display text-base leading-tight font-bold sm:text-xl">
          {titulo}
        </h2>
        <span className="shrink-0 font-display text-lg font-bold text-[#C9A227] sm:text-xl">
          {numero}
        </span>
      </div>

      <p className="relative z-10 mb-2 shrink-0 text-[11px] leading-snug text-[#4A1215]/80 sm:text-xs">
        {subtitulo}
      </p>

      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 grid-rows-1 gap-2 sm:gap-3">
        {items.map((item) => (
          <article
            key={item.nombre}
            className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6] p-2 sm:p-2.5 shadow-sm"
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

            <div className="mt-1 flex min-h-0 flex-col">
              <div className="min-h-0 overflow-hidden">
                <h3 className="font-display text-sm leading-tight font-bold text-[#4A1215] sm:text-base">
                  {item.nombre}
                </h3>
                <p className="mt-0.5 text-[10px] leading-snug text-black/75 sm:text-[11px] line-clamp-3">
                  {item.descripcion}
                </p>
              </div>

              <div className="mt-1 flex shrink-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border-t border-[#4A1215]/15 pt-1">
                <span className="text-[8px] font-bold tracking-wider text-[#4A1215]/75 uppercase leading-tight sm:text-[9px]">
                  {item.rendimiento}
                </span>
                <span className="shrink-0 whitespace-nowrap font-display text-sm font-bold text-[#4A1215] sm:text-base">
                  {item.precio}
                </span>
              </div>
              <p className="mt-0.5 text-[8px] leading-tight text-[#4A1215]/70 italic sm:text-[9px]">
                Valor aproximado — varía según el peso del producto
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}