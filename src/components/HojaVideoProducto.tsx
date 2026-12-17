import { publicAsset } from "../publicAsset";

interface HojaVideoProductoProps {
  titulo: string;
  subtitulo: string;
  videoSrc: string;
  poster?: string;
}

function resolveMediaSource(source: string) {
  return /^https?:\/\//i.test(source) ? source : publicAsset(source);
}

export default function HojaVideoProducto({
  titulo,
  subtitulo,
  videoSrc,
  poster,
}: HojaVideoProductoProps) {
  return (
    <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/50 bg-[#4A1215] p-5 text-[#EAE2D6]">
      <div className="pointer-events-none absolute inset-2 border border-[#C9A227]/30" />

      <div className="relative z-10 text-center">
        <h2 className="font-display text-2xl leading-tight text-[#C9A227] sm:text-3xl">
          {titulo}
        </h2>
        <p className="mt-1 text-[11px] text-[#EAE2D6]/80">{subtitulo}</p>
      </div>

      <div className="relative z-20 my-3 flex min-h-0 flex-1 items-center justify-center">
        <div className="aspect-[9/16] h-full max-h-full w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-[#C9A227] bg-black shadow-2xl">
          <video
            src={resolveMediaSource(videoSrc)}
            poster={poster ? resolveMediaSource(poster) : undefined}
            title={titulo}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            onLoadedMetadata={(event) => {
              event.currentTarget.playbackRate = 0.75;
            }}
            onClick={(event) => event.preventDefault()}
            className="pointer-events-none h-full w-full object-contain"
          />
        </div>
      </div>

      <p className="relative z-10 text-center text-[9px] tracking-[0.25em] text-[#EAE2D6]/55 uppercase">
        Proteína lista para servir · FriCarnes Gourmet
      </p>
    </div>
  );
}