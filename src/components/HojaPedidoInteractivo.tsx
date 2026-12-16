import { useState } from "react";
import { contacto } from "../data/contacto";

const opciones = [
  {
    id: "preelaborados",
    label: "🥩 Preelaborados · Lomo y Porchettas",
    mensaje:
      "Me interesan los preelaborados navideños (lomo relleno o porchettas). ¿Me ayudan con precios y disponibilidad?",
  },
  {
    id: "pavo",
    label: "🦃 Pavo o Pavita Mr. Pavo",
    mensaje:
      "Quiero pedir un Pavo o Pavita Mr. Pavo con servicio de marinado y horneado. ¿Me confirman el precio por peso y disponibilidad?",
  },
  {
    id: "pierna",
    label: "🐖 Pierna de Cerdo · 8–10 kg",
    mensaje:
      "Quiero consultar el precio oficial de hoy de la Pierna de Cerdo (8–10 kg) y el servicio de marinado más horneado.",
  },
  {
    id: "bandejitas",
    label: "🍽️ Bandejitas · Res o Pollo",
    mensaje:
      "Me interesan las bandejitas Filet Mignon de Res o Pollo. ¿Me confirman disponibilidad?",
  },
  {
    id: "salsas",
    label: "🍄 Salsas Navideñas",
    mensaje:
      "Quiero agregar salsas navideñas de champiñones o ciruela a mi pedido.",
  },
] as const;

type OpcionId = (typeof opciones)[number]["id"];

export default function HojaPedidoInteractivo() {
  const [seleccion, setSeleccion] = useState<OpcionId[]>([]);
  const opcionesSeleccionadas = opciones.filter((opcion) =>
    seleccion.includes(opcion.id)
  );
  const mensaje = opcionesSeleccionadas
    .map((opcion) => opcion.mensaje)
    .join("\n\n");
  const waLink =
    opcionesSeleccionadas.length > 0
      ? `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(
          `¡Hola FriCarnes Gourmet! Vi su catálogo navideño y me interesa hacer un pedido.\n\n${mensaje}\n\n¿Me ayudan a coordinar mi compra?`
        )}`
      : undefined;

  const toggleOpcion = (id: OpcionId) => {
    setSeleccion((actual) =>
      actual.includes(id)
        ? actual.filter((opcionId) => opcionId !== id)
        : [...actual, id]
    );
  };

  return (
    <div className="book-page relative flex h-full w-full flex-col overflow-hidden border-2 border-[#C9A227]/70 bg-gradient-to-b from-[#3A0C0F] via-[#5C1418] to-[#3A0C0F] p-3 text-[#EAE2D6] sm:p-5">
      <div className="pointer-events-none absolute inset-2 border border-[#C9A227]/40" />

      <div className="relative z-10 shrink-0 text-center">
        <span className="text-xl sm:text-2xl" aria-hidden="true">
          🎄🛒
        </span>
        <h2 className="mt-1 font-display text-xl leading-tight text-[#C9A227] sm:text-3xl">
          Arma tu pedido navideño
        </h2>
        <p className="mt-1 text-[9px] leading-relaxed text-[#EAE2D6]/85 sm:text-xs">
          Elige una o varias opciones y enviaremos tu consulta lista por WhatsApp.
        </p>
      </div>

      <div className="book-page__scroll relative z-10 my-2 min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1 sm:space-y-2">
        {opciones.map((opcion) => {
          const activa = seleccion.includes(opcion.id);

          return (
            <button
              key={opcion.id}
              type="button"
              aria-pressed={activa}
              onClick={() => toggleOpcion(opcion.id)}
              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-left transition sm:px-3 sm:py-2 ${
                activa
                  ? "border-[#F5D77A] bg-[#C9A227] font-bold text-[#4A1215] shadow-lg"
                  : "border-[#C9A227]/35 bg-black/30 text-[#EAE2D6] hover:border-[#C9A227]"
              }`}
            >
              <span className="text-[10px] leading-snug sm:text-xs">
                {opcion.label}
              </span>
              <span className="shrink-0 text-sm sm:text-base" aria-hidden="true">
                {activa ? "✓" : "+"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative z-10 shrink-0 space-y-1.5 text-center sm:space-y-2">
        <p className="text-[8px] text-[#EAE2D6]/80 sm:text-[10px]">
          {seleccion.length === 0
            ? "Selecciona al menos una opción para continuar."
            : `Seleccionaste ${seleccion.length} ${
                seleccion.length === 1 ? "opción" : "opciones"
              }.`}
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          aria-disabled={!waLink}
          tabIndex={waLink ? 0 : -1}
          className={`pointer-events-auto relative z-30 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 px-3 py-2 text-center text-[9px] leading-tight font-bold tracking-wide uppercase transition sm:py-2.5 sm:text-xs ${
            waLink
              ? "border-[#F5D77A] bg-gradient-to-r from-[#C9A227] via-[#F5D77A] to-[#C9A227] text-[#4A1215] shadow-[0_0_24px_rgba(201,162,39,0.5)]"
              : "pointer-events-none cursor-not-allowed border-[#C9A227]/30 bg-[#4A1215] text-[#EAE2D6]/50"
          }`}
        >
          💬{" "}
          {waLink
            ? "¿Te interesó alguno? Pregunta ya y no te quedes sin el tuyo"
            : "Selecciona una opción"}
        </a>
        <p className="text-[7px] tracking-[0.2em] text-[#EAE2D6]/55 uppercase sm:text-[8px]">
          FriCarnes Gourmet · Guayaquil
        </p>
      </div>
    </div>
  );
}