import { useEffect, useState } from "react";

interface ContadorProps {
  fechaLimite: string; // ISO: "2026-12-20T23:59:59"
  etiqueta?: string;
}

function calcularTiempo(fecha: string) {
  const diff = new Date(fecha).getTime() - Date.now();
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, expirado: true };
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s, expirado: false };
}

export default function ContadorRegresivo({
  fechaLimite,
  etiqueta = "Faltan",
}: ContadorProps) {
  const [tiempo, setTiempo] = useState(calcularTiempo(fechaLimite));

  useEffect(() => {
    const id = setInterval(() => setTiempo(calcularTiempo(fechaLimite)), 1000);
    return () => clearInterval(id);
  }, [fechaLimite]);

  if (tiempo.expirado) {
    return (
      <p className="mt-0.5 text-[8px] font-bold text-[#C9A227] uppercase tracking-wider">
        ¡Plazo cerrado!
      </p>
    );
  }

  const bloques = [
    { valor: tiempo.d, unidad: "d" },
    { valor: tiempo.h, unidad: "h" },
    { valor: tiempo.m, unidad: "m" },
    { valor: tiempo.s, unidad: "s" },
  ];

  return (
    <div className="mt-1 flex items-center justify-center gap-1">
      <span className="text-[8px] font-semibold text-[#EAE2D6]/70 uppercase tracking-wider">
        {etiqueta}
      </span>
      {bloques.map((b) => (
        <div
          key={b.unidad}
          className="flex flex-col items-center rounded-md border border-[#C9A227]/50 bg-black/40 px-1 py-0.5 min-w-[22px]"
        >
          <span className="font-display text-[11px] font-bold leading-none text-[#C9A227] tabular-nums">
            {String(b.valor).padStart(2, "0")}
          </span>
          <span className="text-[6px] uppercase text-[#EAE2D6]/70">
            {b.unidad}
          </span>
        </div>
      ))}
    </div>
  );
}