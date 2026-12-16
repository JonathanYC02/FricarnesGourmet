interface HojaExplicativaProps {
  numero: string;
  titulo: string;
  subtitulo: string;
  bloques: {
    titulo: string;
    detalle: string;
    precio?: string;
  }[];
  notaFinal?: string;
  colorFondo?: "crema" | "vino";
}

export default function HojaExplicativa({
  numero,
  titulo,
  subtitulo,
  bloques,
  notaFinal,
  colorFondo = "crema",
}: HojaExplicativaProps) {
  const esVino = colorFondo === "vino";

  return (
    <div
      className={`book-page relative flex h-full w-full flex-col justify-between overflow-hidden border p-5 ${
        esVino
          ? "border-[#C9A227]/40 bg-[#4A1215] text-[#EAE2D6]"
          : "border-[#C9A227]/40 bg-[#EAE2D6] text-[#4A1215]"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-2 border ${
          esVino ? "border-[#C9A227]/40" : "border-[#4A1215]/15"
        }`}
      />

      <div className="relative z-10">
        <div className="mb-3 flex items-center justify-between border-b border-current/20 pb-2">
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#C9A227] uppercase">
            {titulo}
          </span>
          <span className="font-display text-xl font-bold text-[#C9A227]">
            {numero}
          </span>
        </div>
        <p className="text-xs leading-relaxed opacity-85 sm:text-sm">
          {subtitulo}
        </p>
      </div>

      <div className="book-page__scroll relative z-10 my-3 min-h-0 flex-1 space-y-3 overflow-auto pr-1">
        {bloques.map((bloque, index) => (
          <div
            key={`${bloque.titulo}-${index}`}
            className={`rounded-lg border p-3 ${
              esVino
                ? "border-[#C9A227]/30 bg-black/25"
                : "border-[#4A1215]/15 bg-[#F5EFE6]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-display text-base leading-tight font-bold text-[#C9A227] sm:text-lg">
                {bloque.titulo}
              </h4>
              {bloque.precio && (
                <span className="shrink-0 whitespace-nowrap font-display text-base font-bold text-[#C9A227] sm:text-lg">
                  {bloque.precio}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs leading-snug opacity-90 sm:text-[13px]">
              {bloque.detalle}
            </p>
          </div>
        ))}
      </div>

      {notaFinal && (
        <div
          className={`relative z-10 rounded-lg p-3 text-xs font-semibold sm:text-[13px] ${
            esVino
              ? "bg-[#C9A227] text-[#4A1215]"
              : "bg-[#4A1215] text-[#EAE2D6]"
          }`}
        >
          {notaFinal}
        </div>
      )}
    </div>
  );
}
