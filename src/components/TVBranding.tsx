import { useEffect, useState } from "react";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import SnowLayer from "./SnowLayer";
import { publicAsset } from "../publicAsset";

const TIEMPO_ROTACION = 9000; // 9 segundos por producto

interface Escena {
  id: string;
  titulo: string;
  imagen: string;
  precio: string;
  precioNota?: string;
  vinietas: string[];
  badge?: string;
}

const escenas: Escena[] = [
  {
    id: "lomo-cerdo-relleno",
    titulo: "Lomo de Cerdo Relleno",
    imagen: "/productos/lomo-cerdo-crudo.jpg",
    precio: "$35 – $40",
    precioNota: "Costo aproximado según peso",
    vinietas: [
      "Relleno con queso cheddar, espinaca y jamón",
      "Ideal para hornear en Navidad",
      "Rinde 7 a 9 porciones",
    ],
    badge: "🔥 MÁS VENDIDO",
  },
  {
    id: "porchetta-frutos-secos",
    titulo: "Porchetta de Frutos Secos",
    imagen: "/productos/porchetta-frutos-secos-cruda.jpg",
    precio: "$38 – $42",
    precioNota: "Costo aproximado según peso",
    vinietas: [
      "Rellena de queso maduro, pasas y nueces",
      "Toque navideño único",
      "Rinde 7 a 9 porciones",
    ],
    badge: "⭐ PREMIUM",
  },
  {
    id: "porchetta-bosque",
    titulo: "Porchetta Estilo del Bosque",
    imagen: "/productos/porchetta-bosque-cruda.jpeg",
    precio: "$38 – $42",
    precioNota: "Costo aproximado según peso",
    vinietas: [
      "Rellena de champiñones y queso holandés",
      "Aromas de finas hierbas",
      "Rinde 7 a 9 porciones",
    ],
    badge: "🌿 NUEVO",
  },
  {
    id: "pavita-mr-pavo-6-7kg",
    titulo: "Pavita Mr. Pavo (6–7 kg)",
    imagen: "/productos/pavita.jpg",
    precio: "+$45",
    precioNota: "Servicio marinado + horneado (adicional al peso crudo)",
    vinietas: [
      "Marinada con especias y hierbas",
      "Jugosidad exclusiva FriCarnes",
      "$2.63/lb crudo",
    ],
    badge: "🎁 IDEAL FAMILIA",
  },
  {
    id: "pavo-mr-pavo-10-12kg",
    titulo: "Pavo Mr. Pavo (10–12 kg)",
    imagen: "/productos/pavo.jpg",
    precio: "+$50",
    precioNota: "Servicio marinado + horneado (adicional al peso crudo)",
    vinietas: [
      "Marinado con especias y hierbas",
      "Jugosidad exclusiva FriCarnes",
      "$2.49/lb crudo",
    ],
    badge: "👑 GRANDE",
  },
  {
    id: "tarrina-pavo-1l",
    titulo: "Tarrina de Pavo 1 Litro",
    imagen: "/productos/tarrina-pavo.jpg",
    precio: "$15",
    precioNota: "Incluye porción de gravy gratis",
    vinietas: [
      "Lista para acompañar tu cena",
      "1 litro de sabor navideño",
      "Gravy gratis incluido",
    ],
    badge: "🍗 GRATIS GRAVY",
  },
  {
    id: "pierna-cerdo-8-10kg",
    titulo: "Pierna de Cerdo (8–10 kg)",
    imagen: "/productos/pierna-cerdo.jpg",
    precio: "Consultar hoy",
    precioNota: "Servicio marinado + horneado: +$50 adicional",
    vinietas: [
      "Marinada con especias tradicionales",
      "Sabor intenso y equilibrado",
      "Precio por libra según fecha",
    ],
    badge: "🔥 TOP",
  },
  {
    id: "bandeja-filet-mignon-res",
    titulo: "Filet Mignon de Res x6",
    imagen: "/productos/bandeja-filet-res.jpg",
    precio: "$20.99",
    precioNota: "6 unidades · ideal 1 a 2 personas",
    vinietas: [
      "Medallones de lomo fino de res",
      "Envuelto en tocino y romero",
      "Corte premium gourmet",
    ],
    badge: "🥩 GOURMET",
  },
  {
    id: "bandeja-filet-mignon-pollo",
    titulo: "Pollo Estilo Filet Mignon x6",
    imagen: "/productos/bandeja-filet-pollo.jpg",
    precio: "$8.50",
    precioNota: "6 unidades · ideal 1 a 2 personas",
    vinietas: [
      "Medallones de pechuga de pollo",
      "Envuelto en tocino y romero",
      "Alternativa gourmet ligera",
    ],
    badge: "🍗 LIGERO",
  },
  {
    id: "salsas-navidenas",
    titulo: "Salsas Navideñas",
    imagen: "/productos/referencia-salsas.jpg",
    precio: "$10",
    precioNota: "Tarrina de medio litro (500 ml)",
    vinietas: [
      "Champiñones: cremosa para untar o bañar",
      "Ciruela: agridulce para carnes",
      "Ambas en medio litro",
    ],
    badge: "🍄 $10",
  },
];

export default function TVBranding() {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [avisoIdx, setAvisoIdx] = useState(0);

  const escena = escenas[idx];

  useEffect(() => {
    const tick = 100;
    const steps = TIEMPO_ROTACION / tick;
    let step = 0;

    const progressId = setInterval(() => {
      step = (step + 1) % (steps + 1);
      setProgress((step / steps) * 100);
    }, tick);

    const productId = setInterval(() => {
      setIdx((prev) => (prev + 1) % escenas.length);
    }, TIEMPO_ROTACION);

    return () => {
      clearInterval(progressId);
      clearInterval(productId);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setAvisoIdx((prev) => (prev + 1) % branding.avisosMarketing.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-gradient-to-br from-[#5C1418] via-[#2b0d0e] to-[#5C1418] text-[#EAE2D6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(201,162,39,0.35),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(123,30,30,0.8),transparent_55%),radial-gradient(circle_at_50%_50%,rgba(245,215,122,0.12),transparent_60%)]" />
      <SnowLayer density={90} />

      {/* HEADER */}
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-[3vw] pt-[2vh]">
        <div className="flex items-center gap-3">
          <div className="h-[6vh] w-[6vh] overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215] shadow-[0_0_25px_rgba(201,162,39,0.65)]">
            <img
              src={publicAsset("/marca/logo-original.jpg")}
              alt="FriCarnes Gourmet"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-display text-[1.6vw] leading-none text-[#F5D77A] drop-shadow-[0_2px_10px_rgba(201,162,39,0.7)]">
              FriCarnes Gourmet
            </p>
            <p className="text-[0.7vw] tracking-[0.35em] text-[#EAE2D6]/80 uppercase">
              Catálogo Navideño {branding.anio}
            </p>
          </div>
        </div>
        <div className="rounded-full border border-[#C9A227]/50 bg-black/40 px-[1.4vw] py-[0.4vh]">
          <span className="text-[0.75vw] font-bold text-[#C9A227] uppercase tracking-widest">
            {idx + 1} / {escenas.length}
          </span>
        </div>
      </header>

      {/* CONTENIDO */}
      <section className="relative z-10 flex h-full w-full items-center justify-center px-[3vw] pt-[9vh] pb-[10vh]">
        {/* Imagen gigante */}
        <div className="relative h-[75vh] w-[54vw] shrink-0 overflow-hidden rounded-3xl border-4 border-[#C9A227] bg-black/30 shadow-[0_0_70px_rgba(201,162,39,0.5)]">
          <img
            key={escena.id}
            src={publicAsset(escena.imagen)}
            alt={escena.titulo}
            className="h-full w-full object-cover"
            style={{ animation: "zoomFade 9s ease-in-out infinite" }}
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1200&auto=format&fit=crop";
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          {escena.badge && (
            <span className="absolute top-[2vh] left-[1.5vw] rounded-full border border-[#F5D77A] bg-[#7B1E1E] px-[1.2vw] py-[0.6vh] text-[1vw] font-bold uppercase tracking-wider text-[#F5D77A] shadow-[0_0_20px_rgba(245,215,122,0.6)]">
              {escena.badge}
            </span>
          )}
        </div>

        {/* Texto a la derecha */}
        <div
          key={`text-${escena.id}`}
          className="ml-[3vw] flex h-[75vh] w-[38vw] flex-col justify-center"
          style={{ animation: "fadeIn 0.6s ease-out" }}
        >
          <h1 className="font-display text-[3.6vw] leading-[1.05] text-[#F5D77A] drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)]">
            {escena.titulo}
          </h1>

          <ul className="mt-[2.5vh] space-y-[1.2vh]">
            {escena.vinietas.map((v, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-[1.35vw] leading-snug text-[#EAE2D6]/95"
              >
                <span className="mt-[0.7vh] h-[0.8vh] w-[0.8vh] shrink-0 rounded-full bg-[#F5D77A] shadow-[0_0_8px_rgba(245,215,122,0.9)]" />
                <span>{v}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[3vh] inline-block self-start rounded-2xl border-2 border-[#C9A227] bg-[#4A1215]/90 px-[2.2vw] py-[1.2vh] shadow-[0_0_30px_rgba(201,162,39,0.5)]">
            <span className="font-display text-[3vw] font-bold text-[#F5D77A]">
              {escena.precio}
            </span>
          </div>
          {escena.precioNota && (
            <p className="mt-[0.8vh] text-[1vw] italic text-[#EAE2D6]/80">
              {escena.precioNota}
            </p>
          )}

          {/* Barra de progreso */}
          <div className="mt-[2.5vh] h-[0.7vh] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#C9A227] via-[#F5D77A] to-[#C9A227] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* TICKER + FOOTER */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col">
        <div className="flex items-center justify-center border-t-2 border-[#C9A227]/50 bg-[#4A1215]/95 px-[2vw] py-[0.5vh]">
          <span className="truncate text-[0.9vw] font-bold tracking-wider text-[#F5D77A]">
            {branding.avisosMarketing[avisoIdx]}
          </span>
        </div>
        <footer className="flex items-center justify-center gap-[1.5vw] bg-[#4A1215] px-[2vw] py-[0.7vh]">
          <span className="text-[0.9vw] font-bold tracking-wider text-[#EAE2D6]">
            🎄 Pedidos Navidad hasta el {branding.fechas.navidad} · Fin de Año hasta el {branding.fechas.finDeAnio}
          </span>
          <span className="rounded-full border border-[#F5D77A] bg-[#C9A227] px-[1.2vw] py-[0.4vh] text-[0.9vw] font-bold text-[#4A1215] shadow-[0_0_15px_rgba(245,215,122,0.7)]">
            📲 WhatsApp: {contacto.telefonoVisible}
          </span>
        </footer>
      </div>
    </main>
  );
}