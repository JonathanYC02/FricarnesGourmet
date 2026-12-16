import { useEffect, useRef, useState } from "react";
import type { PageFlip as PageFlipInstance, SizeType } from "page-flip";
import { branding } from "../data/branding";
import { contacto } from "../data/contacto";
import { productos } from "../data/productos";
import HojaPorchettas from "./HojaPorchettas";
import HojaProductoEstrella from "./HojaProductoEstrella";
import HojaVideoProducto from "./HojaVideoProducto";
import HojaVideoAuto from "./HojaVideoAuto";
import HojaPavos from "./HojaPavos";
import HojaTarrinaPavo from "./HojaTarrinaPavo";
import SoundManager from "./SoundManager";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "./RedesIconos";
import {
  CoronaLaurel,
  Destellos,
  MarcoOrnamental,
  MoñoNavidad,
} from "./OrnamentoNavidad";
import { publicAsset } from "../publicAsset";

const INTERACTIVE_PAGE_SELECTOR =
  "a, button, input, select, textarea, iframe, video, audio, [contenteditable='true'], .product-card__details, .book-page__scroll";

function destroyPageFlip(
  pageFlip: PageFlipInstance,
  element: HTMLDivElement,
  pages: HTMLElement[]
) {
  const parent = element.parentElement;
  const nextSibling = element.nextSibling;
  pageFlip.destroy();

  if (parent) {
    parent.insertBefore(
      element,
      nextSibling?.parentElement === parent ? nextSibling : null
    );
    pages.forEach((pageElement) => element.appendChild(pageElement));
  }
}

function isInteractivePageTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    target.closest(INTERACTIVE_PAGE_SELECTOR) !== null
  );
}

function stopPageFlipForInteractiveTarget(event: {
  target: EventTarget | null;
  stopPropagation: () => void;
}) {
  if (isInteractivePageTarget(event.target)) {
    event.stopPropagation();
  }
}

function navigatePage(
  direction: "previous" | "next",
  pageFlip: PageFlipInstance | null
) {
  if (!pageFlip) return;

  const settings = pageFlip.getSettings();
  const clickLock = settings.disableFlipByClick;
  // The library applies this lock to its programmatic flip controls too.
  settings.disableFlipByClick = false;

  try {
    if (direction === "previous") {
      pageFlip.flipPrev();
    } else {
      pageFlip.flipNext();
    }
  } finally {
    settings.disableFlipByClick = clickLock;
  }
}

function formatShortDate(value: string) {
  const [day, month] = value.split(" de ");
  if (!day || !month) return value.toUpperCase();
  return `${day} ${month.slice(0, 3).toUpperCase()}`;
}

export default function BookFlip() {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const flipRef = useRef<PageFlipInstance | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);
  const [avisoIdx, setAvisoIdx] = useState(0);
  const [initError, setInitError] = useState<string | null>(null);

  const pavos = productos.filter(
    (product) => product.categoria === "Pavo Estilo FriCarnes"
  );
  const tarrinaPavo = pavos[2];
  const piernas = productos.filter(
    (product) => product.categoria === "Pierna de Cerdo"
  );
  const bandejitas = productos.filter(
    (product) => product.categoria === "Bandejitas"
  );
  const salsas = productos.filter(
    (product) => product.categoria === "Salsas Navideñas"
  );

  const waLink = `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(
    "Hola, quiero más información o separar mi cartilla navideña de FriCarnes Gourmet."
  )}`;
  const pedidoWaLink = `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(
    "¡Hola FriCarnes Gourmet! Vi su catálogo navideño y me interesa hacer un pedido. ¿Me ayudan con más información?"
  )}`;
  const socialHotspots = [
    {
      label: "Instagram",
      href: contacto.redes.instagram,
      left: "32.5%",
      width: "4.5%",
    },
    {
      label: "Facebook",
      href: contacto.redes.facebook,
      left: "36.8%",
      width: "4.5%",
    },
    {
      label: "TikTok",
      href: contacto.redes.tiktok,
      left: "41.2%",
      width: "4.5%",
    },
    {
      label: "Síguenos en redes",
      href: contacto.redes.instagram,
      left: "46.5%",
      width: "20%",
    },
  ];

  useEffect(() => {
    if (branding.avisosMarketing.length < 2) return;

    const intervalId = window.setInterval(() => {
      setAvisoIdx((current) => (current + 1) % branding.avisosMarketing.length);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    let mounted = true;
    let initVersion = 0;
    let pageFlip: PageFlipInstance | null = null;
    let bookElement: HTMLDivElement | null = null;
    let pages: HTMLElement[] = [];
    let resizeFrame = 0;
    const portraitQuery = window.matchMedia("(max-width: 767px)");

    const initialize = async () => {
      const version = ++initVersion;
      const currentPageIndex = pageFlip?.getCurrentPageIndex() ?? 0;

      try {
        const { PageFlip } = await import("page-flip");
        if (!mounted || version !== initVersion) return;

        if (pageFlip && bookElement) {
          if (flipRef.current === pageFlip) {
            flipRef.current = null;
          }
          destroyPageFlip(pageFlip, bookElement, pages);
          pageFlip = null;
        }

        bookElement = bookRef.current;
        if (!bookElement) return;

        pages = Array.from(
          bookElement.querySelectorAll<HTMLElement>(".book-page")
        );
        if (pages.length === 0) {
          throw new Error("No se encontraron páginas para inicializar el libro.");
        }

        const isMobile = portraitQuery.matches;
        pageFlip = new PageFlip(bookElement, {
          width: 440,
          height: 630,
          size: "stretch" as SizeType,
          minWidth: 280,
          maxWidth: 440,
          minHeight: 400,
          maxHeight: 630,
          showCover: false,
          maxShadowOpacity: 0.75,
          drawShadow: true,
          flippingTime: 950,
          usePortrait: isMobile,
          mobileScrollSupport: true,
          swipeDistance: 15,
          showPageCorners: false,
          disableFlipByClick: true,
          startZIndex: 0,
          clickEventForward: false,
        });

        const initializedFlip = pageFlip;
        initializedFlip.on("flip", (event) => {
          if (typeof event.data === "number") {
            setPage(Math.min(pages.length, Math.max(1, event.data + 1)));
          }
        });
        initializedFlip.loadFromHTML(pages);
        if (currentPageIndex > 0) {
          initializedFlip.turnToPage(currentPageIndex);
        }
        flipRef.current = initializedFlip;
        setTotal(pages.length);
        setPage(initializedFlip.getCurrentPageIndex() + 1);
      } catch (error) {
        if (pageFlip && bookElement) {
          if (flipRef.current === pageFlip) {
            flipRef.current = null;
          }
          destroyPageFlip(pageFlip, bookElement, pages);
          pageFlip = null;
        }
        if (mounted && version === initVersion) {
          const message =
            error instanceof Error
              ? error.message
              : "Error desconocido al cargar el libro.";
          setInitError(message);
        }
        console.error("No se pudo inicializar el libro interactivo.", error);
      }
    };

    const handleBreakpointChange = () => {
      void initialize();
    };

    const handleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => pageFlip?.update());
    };

    portraitQuery.addEventListener("change", handleBreakpointChange);
    window.addEventListener("resize", handleResize);
    void initialize();

    return () => {
      mounted = false;
      initVersion += 1;
      window.cancelAnimationFrame(resizeFrame);
      portraitQuery.removeEventListener("change", handleBreakpointChange);
      window.removeEventListener("resize", handleResize);
      if (flipRef.current === pageFlip) {
        flipRef.current = null;
      }
      if (pageFlip && bookElement) {
        destroyPageFlip(pageFlip, bookElement, pages);
      }
    };
  }, []);

  return (
    <div className="relative flex w-full flex-col items-center gap-3 px-2">
      <div className="flex items-center justify-center gap-3 rounded-full border border-[#C9A227]/30 bg-black/60 px-5 py-1.5 text-xs text-white/90 shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={() => navigatePage("previous", flipRef.current)}
          className="px-2 transition hover:text-[#C9A227]"
          aria-label="Página anterior"
        >
          ◀
        </button>
        <span className="min-w-[64px] text-center text-[11px] font-semibold tracking-[0.25em] text-[#C9A227] tabular-nums">
          {page} / {total}
        </span>
        <button
          type="button"
          onClick={() => navigatePage("next", flipRef.current)}
          className="px-2 transition hover:text-[#C9A227]"
          aria-label="Página siguiente"
        >
          ▶
        </button>
      </div>

      {branding.avisosMarketing.length > 0 && (
        <div
          aria-live="polite"
          className="relative z-40 flex max-w-[92vw] items-center gap-1.5 rounded-full border-2 border-[#C9A227] bg-gradient-to-r from-[#7B1E1E] via-[#4A1215] to-[#7B1E1E] px-3 py-1 text-center text-[10px] leading-tight font-bold text-[#EAE2D6] shadow-[0_0_20px_rgba(201,162,39,0.5)] backdrop-blur-md sm:px-5 sm:py-1.5 sm:text-sm"
        >
          <span className="shrink-0">⏳</span>
          <span className="min-w-0 flex-1 truncate">
            {branding.avisosMarketing[avisoIdx]}
          </span>
          <span className="shrink-0 text-[#C9A227]">✨</span>
        </div>
      )}

      <div className="relative mt-2 flex w-full max-w-[960px] items-center justify-center overflow-hidden px-2">
        <div className="pointer-events-none absolute -bottom-6 left-1/2 h-10 w-[80%] -translate-x-1/2 rounded-full bg-black/80 blur-2xl" />

        <div
          ref={bookRef}
          className="relative h-[min(76vh,620px)] w-[94vw] max-w-[880px] md:h-[min(78vh,640px)]"
          onMouseDownCapture={stopPageFlipForInteractiveTarget}
          onTouchStartCapture={stopPageFlipForInteractiveTarget}
          onClickCapture={(event) => {
            const pageFlip = flipRef.current;
            const target = event.target;
            if (
              !pageFlip?.getSettings().usePortrait ||
              isInteractivePageTarget(target)
            ) {
              return;
            }

            const bounds = bookRef.current?.getBoundingClientRect();
            if (!bounds) return;
            const isLeftSide =
              event.clientX < bounds.left + bounds.width / 2;
            const verticalPosition =
              (event.clientY - bounds.top) / bounds.height;
            // PageFlip handles right-side corner taps natively.
            if (
              !isLeftSide &&
              (verticalPosition <= 0.27 || verticalPosition >= 0.73)
            ) {
              return;
            }

            event.stopPropagation();
            navigatePage(
              isLeftSide ? "previous" : "next",
              pageFlip
            );
          }}
        >
          <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/30 bg-[#4A1215] p-8 text-[#EAE2D6]">
            <div className="pointer-events-none absolute inset-3 border border-[#C9A227]/50" />
            <div className="relative z-10 my-auto text-center">
              <span className="text-[10px] font-bold tracking-[0.35em] text-[#C9A227] uppercase">
                Edición Navideña {branding.anio}
              </span>
              <h1 className="mt-3 font-display text-3xl leading-tight text-[#C9A227] sm:text-4xl">
                {branding.eslogan}
              </h1>
              <div className="mx-auto my-4 h-px w-14 bg-[#C9A227]" />
              <p className="mx-auto max-w-[90%] text-sm leading-relaxed text-[#EAE2D6]/85">
                {branding.fraseNavidad}
              </p>
            </div>
            <div className="relative z-10 text-center text-[9px] tracking-[0.3em] text-[#EAE2D6]/60 uppercase">
              {branding.nombre}
            </div>
          </div>

          <div className="book-page relative h-full w-full overflow-hidden border-0 bg-[#4A1215] p-0">
            <img
              src={publicAsset("/marca/portada-hoja-2.png")}
              alt="Portada navideña FriCarnes Gourmet con pedidos por WhatsApp, redes sociales y ubicación en Google Maps"
              className="absolute inset-0 h-full w-full object-contain"
              draggable={false}
            />

            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Pedir por WhatsApp a FriCarnes Gourmet"
              className="pointer-events-auto absolute z-30 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C9A227]"
              style={{ left: "3%", top: "91%", width: "26%", height: "8%" }}
              onMouseDownCapture={(event) => event.stopPropagation()}
              onTouchStartCapture={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            />

            {socialHotspots.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir ${social.label} de FriCarnes Gourmet`}
                className="pointer-events-auto absolute z-30 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C9A227]"
                style={{
                  left: social.left,
                  top: "91%",
                  width: social.width,
                  height: "8%",
                }}
                onMouseDownCapture={(event) => event.stopPropagation()}
                onTouchStartCapture={(event) => event.stopPropagation()}
                onClick={(event) => event.stopPropagation()}
              />
            ))}

            <a
              href={contacto.mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir ubicación de FriCarnes Gourmet en Google Maps"
              className="pointer-events-auto absolute z-30 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C9A227]"
              style={{ left: "68%", top: "91%", width: "30%", height: "8%" }}
              onMouseDownCapture={(event) => event.stopPropagation()}
              onTouchStartCapture={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            />
          </div>

          <HojaProductoEstrella
            numero="01"
            titulo="Lomo de Cerdo Relleno"
            descripcion="Carne magra de cerdo rellena de queso cheddar, espinaca, jamón y especias, ideal para compartir en Navidad."
            precio="$35 – $40"
            rendimiento="Rinde 7 a 9 porciones"
            imagenes={[
              {
                src: "/productos/lomo-cerdo-crudo.jpg",
                alt: "Lomo de cerdo relleno crudo",
                etiqueta: "Crudo",
              },
              {
                src: "/productos/lomo-cerdo-cocido.jpg",
                alt: "Lomo de cerdo relleno horneado y cortado",
                etiqueta: "Horneado · corte terminado",
              },
            ]}
          />

          <HojaVideoProducto
            titulo="El corte terminado"
            subtitulo="Proteína preparada y cortada por la mitad."
            videoSrc="/videos/preelaborado-corte-6s.mp4"
            poster="/productos/lomo-cerdo-cocido.jpg"
          />

          <HojaPorchettas
            numero="02"
            titulo="Porchettas Navideñas Estilo FriCarnes Gourmet"
            subtitulo="Dos opciones artesanales rellenas para compartir en la cena navideña."
            items={[
              {
                nombre: "Porchetta de Frutos Secos",
                descripcion:
                  "Carne jugosa de cerdo rellena de queso maduro, pasas avinadas y nueces, con un toque navideño.",
                precio: "$38 – $42",
                rendimiento: "Rinde 7 a 9 porciones",
                imagen: "/productos/porchetta-frutos-secos-cruda.jpg",
                imagenes: [
                  {
                    src: "/productos/porchetta-frutos-secos-cruda.jpg",
                    etiqueta: "Cruda",
                  },
                  {
                    src: "/productos/porchetta-frutos-secos-cocida-corte.jpg",
                    etiqueta: "Horneada · corte terminado",
                  },
                ],
              },
              {
                nombre: "Porchetta Estilo del Bosque",
                descripcion:
                  "Carne jugosa de cerdo con champiñones, queso holandés y finas hierbas, inspirada en los sabores del bosque.",
                precio: "$38 – $42",
                rendimiento: "Rinde 7 a 9 porciones",
                imagen: "/productos/porchetta-bosque-cruda.jpeg",
                imagenes: [
                  {
                    src: "/productos/porchetta-bosque-cruda.jpeg",
                    etiqueta: "Cruda",
                  },
                ],
                videoSrc: "/videos/porchetta-bosque.mp4",
                videoPoster: "/productos/porchetta-bosque-cocida.jpeg",
              },
            ]}
          />

          <HojaVideoProducto
            titulo="Apertura de la Porchetta"
            subtitulo="Así se ve el relleno artesanal de nuestra Porchetta de Frutos Secos al cortarla."
            videoSrc="/videos/porchetta-frutos-secos.mp4"
            poster="/productos/porchetta-frutos-secos-cocida-corte.jpg"
          />

          <HojaPavos productos={pavos} />

          {tarrinaPavo && <HojaTarrinaPavo producto={tarrinaPavo} />}

          <HojaVideoAuto
            titulo="Pavita Estilo FriCarnes"
            subtitulo="Marinada y horneada lista para tu mesa."
            videoSrc="/videos/pavita.mp4"
            poster="/productos/pavita.jpg"
            nota="Pavita lista para servir · FriCarnes Gourmet"
          />

          <HojaVideoAuto
            titulo="Pavo Estilo FriCarnes"
            subtitulo="Pavo marinado y horneado para una mesa navideña completa."
            videoSrc="/videos/pavo.mp4"
            poster="/productos/pavo.jpg"
            nota="Pavo listo para servir · FriCarnes Gourmet"
          />

          {piernas[0] && (
            <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-4 text-[#4A1215]">
              <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />
              <div className="relative z-10 shrink-0">
                <span className="text-xs font-bold tracking-[0.25em] text-[#C9A227] uppercase">
                  Pierna de Cerdo Estilo FriCarnes
                </span>
                <h2 className="mt-1 font-display text-2xl text-[#4A1215]">
                  {piernas[0].nombre}
                </h2>
                <p className="mt-1 text-sm text-[#4A1215]/85">
                  Consulta el valor de hoy en FriCarnes Gourmet según el peso
                  de la pieza.
                </p>
              </div>

              <div className="relative z-10 my-2 min-h-0 flex-1 overflow-hidden rounded-xl border-2 border-[#C9A227]/60 shadow-md">
                <img
                  src={publicAsset(piernas[0].imagen)}
                  alt={piernas[0].nombre}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="relative z-10 rounded-xl border border-[#C9A227]/40 bg-[#F5EFE6] p-3">
                <p className="text-sm leading-relaxed text-[#4A1215]">
                  Exquisita pierna de cerdo marinada con una combinación de
                  especias y aliños tradicionales que le aportan un sabor
                  intenso, aromático y equilibrado.
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-[#4A1215]/15 pt-2">
                  <span className="text-[11px] font-bold text-[#4A1215]/80 uppercase">
                    Servicio marinado + horneado
                  </span>
                  <span className="whitespace-nowrap font-display text-xl font-bold text-[#C9A227]">
                    +$50 adicional
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-[#4A1215]/70 italic">
                  El precio total de la pierna se confirma en el local según el
                  peso y la fecha.
                </p>
              </div>
            </div>
          )}

          <div className="book-page relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#EAE2D6] p-4 text-[#4A1215]">
            <div className="mb-2 flex shrink-0 items-center justify-between border-b border-[#4A1215]/20 pb-1.5">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase">
                Bandejitas para Familias Pequeñas
              </span>
              <span className="font-display text-lg font-bold text-[#C9A227]">
                04
              </span>
            </div>
            <p className="mb-2 text-[10px] text-[#4A1215]/75">
              Porciones compactas ideales para 1 a 2 personas.
            </p>
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
              {bandejitas.map((product) => (
                <article
                  key={product.id}
                  className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-[#C9A227]/50 bg-[#F5EFE6]"
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <img
                      src={publicAsset(product.imagen)}
                      alt={product.nombre}
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="shrink-0 p-2.5">
                    <h3 className="font-display text-sm font-bold text-[#4A1215]">
                      {product.nombre}
                    </h3>
                    <p className="mt-1 text-[10px] leading-snug text-black/75">
                      {product.descripcion}
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-1 border-t border-[#4A1215]/15 pt-1.5">
                      <span className="text-[9px] font-bold text-[#4A1215]/75 uppercase">
                        {product.peso}
                      </span>
                      <span className="font-display text-lg font-bold text-[#4A1215]">
                        {product.precio}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="book-page relative flex h-full w-full flex-col items-center overflow-hidden border border-[#C9A227]/50 bg-gradient-to-b from-[#4A1215] via-[#5C171A] to-[#351012] p-4 text-[#EAE2D6] sm:p-6">
            <div className="pointer-events-none absolute inset-3 border border-[#C9A227]/35" />

            <div className="relative z-10 pt-2 text-center">
              <span className="text-2xl" aria-hidden="true">🎬✨</span>
              <h2 className="mt-1 font-display text-2xl leading-none text-[#C9A227] sm:text-3xl">
                Vive la experiencia
              </h2>
              <p className="mt-1 text-[10px] text-[#EAE2D6]/80 sm:text-xs">
                Así se prepara la Navidad en FriCarnes Gourmet
              </p>
            </div>

            <div className="relative z-10 my-2 flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
              <iframe
                src={contacto.videoReelEmbedUrl}
                title="Reel de FriCarnes Gourmet en Instagram"
                className="pointer-events-auto relative z-20 h-full w-full max-w-[360px] overflow-hidden rounded-2xl border-2 border-[#C9A227] bg-black shadow-2xl"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <a
              href={contacto.videoReelUrl}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto relative z-30 mb-2 inline-flex items-center justify-center rounded-full border border-[#C9A227]/70 bg-[#C9A227] px-5 py-2 text-[10px] font-bold tracking-wider text-[#4A1215] uppercase shadow-lg transition hover:bg-[#EAE2D6] sm:text-xs"
            >
              Abrir Reel en Instagram ↗
            </a>
            <p className="relative z-10 text-center text-[8px] tracking-[0.2em] text-[#EAE2D6]/55 uppercase">
              FriCarnes Gourmet · Guayaquil
            </p>
          </div>

          <div className="book-page relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#EAE2D6] p-4 text-[#4A1215]">
            <div className="mb-2 flex shrink-0 items-center justify-between border-b border-[#4A1215]/20 pb-1.5">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase">
                Salsas Navideñas
              </span>
              <span className="font-display text-lg font-bold text-[#C9A227]">
                05
              </span>
            </div>
            <h2 className="mb-2 shrink-0 text-center font-display text-lg leading-tight text-[#4A1215] sm:text-xl">
              Acompaña tu proteína con nuestras salsas
            </h2>

            <div className="relative min-h-0 flex-[1.35] overflow-hidden rounded-xl border-2 border-[#C9A227] bg-[#F5EFE6]">
              <img
                src={publicAsset("/productos/referencia-salsas.png")}
                alt="Salsas navideñas de FriCarnes Gourmet"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-2 grid shrink-0 grid-cols-2 gap-2">
              {salsas.map((product) => (
                <div
                  key={product.id}
                  className="rounded-lg border border-[#C9A227]/50 bg-[#F5EFE6] p-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold leading-tight text-[#4A1215]">
                      {product.nombre}
                    </h3>
                    <span className="font-display text-lg font-bold text-[#C9A227]">
                      {product.precio}
                    </span>
                  </div>
                  <p className="mt-1 text-[9px] leading-snug text-black/75">
                    Para untar o bañar tu proteína
                  </p>
                  <p className="mt-1 text-[8px] font-semibold text-[#4A1215]/70">
                    500 ml · medio litro
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border-2 border-[#C9A227]/70 bg-gradient-to-b from-[#4A1215] via-[#6B1A1D] to-[#4A1215] p-3 text-[#EAE2D6] sm:p-4">
            <div className="pointer-events-none absolute inset-3 border border-[#C9A227]/40" />
            <div className="relative z-10 mt-1 text-center">
              <span className="text-3xl sm:text-4xl">🎄⏳✨</span>
              <h2 className="mt-1 font-display text-2xl leading-tight font-bold text-[#C9A227] drop-shadow sm:text-5xl">
                FECHAS LÍMITE
              </h2>
              <p className="mt-1 text-[9px] tracking-[0.2em] text-[#EAE2D6]/80 uppercase sm:mt-2 sm:text-xs">
                ¡No dejes tu pedido para última hora!
              </p>
            </div>

            <div className="relative z-10 my-auto space-y-2.5 sm:space-y-4">
              <div className="rounded-2xl border-2 border-[#C9A227] bg-black/35 p-2.5 text-center shadow-[0_0_30px_rgba(201,162,39,0.35)] sm:p-4">
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#C9A227] uppercase sm:text-xs sm:tracking-[0.3em]">
                  Pedidos para Navidad
                </p>
                <p className="mt-1 font-display text-4xl leading-none font-bold text-[#EAE2D6] sm:text-6xl">
                  {formatShortDate(branding.fechas.navidad)}
                </p>
                <p className="mt-1 text-[9px] text-[#EAE2D6]/80 sm:text-xs">
                  Último día para receptar tu pedido navideño
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#C9A227] bg-black/35 p-2.5 text-center shadow-[0_0_30px_rgba(201,162,39,0.35)] sm:p-4">
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#C9A227] uppercase sm:text-xs sm:tracking-[0.3em]">
                  Pedidos para Fin de Año
                </p>
                <p className="mt-1 font-display text-4xl leading-none font-bold text-[#EAE2D6] sm:text-6xl">
                  {formatShortDate(branding.fechas.finDeAnio)}
                </p>
                <p className="mt-1 text-[9px] text-[#EAE2D6]/80 sm:text-xs">
                  Último día para receptar pedidos del 31
                </p>
              </div>
            </div>

            <div className="relative z-10 space-y-1.5 text-center sm:space-y-2">
              <p className="text-[9px] font-semibold text-[#EAE2D6]/90 sm:text-xs">
                ¿Deseas más información o separar tu cartilla?
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto relative z-30 inline-block w-full rounded-full bg-[#C9A227] py-2 text-[10px] font-bold tracking-wider text-[#4A1215] uppercase shadow-xl transition hover:bg-[#EAE2D6] sm:py-3 sm:text-sm"
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

          <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/40 bg-[#EAE2D6] p-3 text-[#4A1215] sm:p-5">
            <div className="pointer-events-none absolute inset-2 border border-[#4A1215]/15" />

            <div className="relative z-10">
              <span className="text-[10px] font-bold tracking-[0.3em] text-[#C9A227] uppercase">
                Visítanos y síguenos
              </span>
              <h2 className="mt-1 font-display text-2xl leading-none text-[#4A1215] sm:text-3xl">
                Estamos cerca de ti
              </h2>
            </div>

            <div className="relative z-10 my-1 overflow-hidden rounded-xl border-2 border-[#C9A227] bg-[#F5EFE6] shadow-xl sm:my-2">
              <div className="pointer-events-none absolute top-2 left-2 z-20 h-4 w-4 border-t-2 border-l-2 border-[#4A1215]" />
              <div className="pointer-events-none absolute top-2 right-2 z-20 h-4 w-4 border-t-2 border-r-2 border-[#4A1215]" />
              <div className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b-2 border-l-2 border-[#4A1215]" />
              <div className="pointer-events-none absolute right-2 bottom-2 z-20 h-4 w-4 border-r-2 border-b-2 border-[#4A1215]" />

              <div className="flex items-center justify-between bg-[#4A1215] px-3 pt-2 pb-1 text-[#EAE2D6]">
                <span className="text-[9px] font-bold tracking-[0.25em] text-[#C9A227] uppercase">
                  Croquis de ubicación
                </span>
                <span className="text-[9px] font-semibold">
                  Guayaquil · Ecuador
                </span>
              </div>

              <div className="relative h-36 w-full sm:h-52">
                <iframe
                  src={contacto.mapsEmbed}
                  title="Ubicación FriCarnes Gourmet"
                  className="pointer-events-auto relative z-20 h-full w-full border-0 saturate-[0.85] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute top-[38%] left-[42%] z-30 rounded border border-[#C9A227] bg-white px-2 py-0.5 text-[9px] font-bold text-[#4A1215] shadow">
                  FriCarnes Gourmet
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-[#C9A227]/40 bg-[#EAE2D6] px-3 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                <span className="break-words text-[8px] font-semibold text-[#4A1215]/80 sm:text-[9px]">
                  📍 {contacto.direccion}
                </span>
                <a
                  href={contacto.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pointer-events-auto relative z-30 shrink-0 whitespace-nowrap text-[9px] font-bold text-[#4A1215] underline"
                >
                  Abrir mapa ↗
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-2 grid grid-cols-[45%_1fr] items-center gap-2 rounded-lg border border-[#C9A227]/40 bg-[#F5EFE6] p-2">
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-[#4A1215]/20">
                <img
                  src={publicAsset("/marca/foto-local.jpg")}
                  alt="Frente del local FriCarnes Gourmet"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#C9A227] uppercase">
                  Cómo encontrarnos
                </p>
                <p className="mt-0.5 text-[10px] leading-tight font-semibold text-[#4A1215]">
                  {contacto.direccion}
                </p>
              </div>
            </div>

            <div className="relative z-10 rounded-lg border border-[#4A1215]/15 bg-[#4A1215]/5 p-2 sm:p-3">
              <p className="mb-1.5 text-[9px] font-bold tracking-[0.25em] text-[#C9A227] uppercase">
                Horario de atención
              </p>
              <div className="space-y-1">
                {contacto.horarios.map((horario) => (
                  <div
                    key={horario.dia}
                    className="flex items-center justify-between gap-2 text-[9px] text-[#4A1215] sm:text-[10px]"
                  >
                    <span className="font-semibold">{horario.dia}</span>
                    <span className="text-right text-[#4A1215]/80">
                      {horario.hora}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <p className="mb-2 text-center text-[9px] font-bold tracking-[0.25em] text-[#C9A227] uppercase">
                Síguenos en redes
              </p>
              <div className="mx-auto grid max-w-xs grid-cols-3 gap-3">
                <a
                  href={contacto.redes.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="pointer-events-auto relative z-30 flex aspect-square items-center justify-center rounded-xl border border-[#C9A227]/55 bg-gradient-to-br from-[#7B1E1E] to-[#4A1215] text-[#EAE2D6] shadow-lg transition hover:-translate-y-1 hover:from-[#C9A227] hover:to-[#C9A227] hover:text-[#4A1215]"
                >
                  <InstagramIcon className="h-7 w-7" />
                </a>
                <a
                  href={contacto.redes.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="pointer-events-auto relative z-30 flex aspect-square items-center justify-center rounded-xl border border-[#C9A227]/55 bg-gradient-to-br from-[#7B1E1E] to-[#4A1215] text-[#EAE2D6] shadow-lg transition hover:-translate-y-1 hover:from-[#C9A227] hover:to-[#C9A227] hover:text-[#4A1215]"
                >
                  <FacebookIcon className="h-7 w-7" />
                </a>
                <a
                  href={contacto.redes.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="pointer-events-auto relative z-30 flex aspect-square items-center justify-center rounded-xl border border-[#C9A227]/55 bg-gradient-to-br from-[#7B1E1E] to-[#4A1215] text-[#EAE2D6] shadow-lg transition hover:-translate-y-1 hover:from-[#C9A227] hover:to-[#C9A227] hover:text-[#4A1215]"
                >
                  <TikTokIcon className="h-7 w-7" />
                </a>
              </div>
            </div>
          </div>

          <div className="book-page order-contact-page relative flex h-full w-full flex-col justify-center gap-3 overflow-hidden border-2 border-[#C9A227]/70 bg-gradient-to-b from-[#3A0C0F] via-[#5C1418] to-[#3A0C0F] p-2 text-[#EAE2D6]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,162,39,0.35),transparent_55%)]" />
            <Destellos />
            <MarcoOrnamental className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

            <div className="relative z-20 flex flex-col gap-2">
              <div className="order-contact-header relative z-20 shrink-0 text-center">
              <div className="order-contact-emblem relative mx-auto h-10 w-10 sm:h-20 sm:w-20">
                <CoronaLaurel className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-2 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A227] bg-[#4A1215]">
                  <img
                    src={publicAsset(branding.imagenPortada)}
                    alt="FriCarnes Gourmet"
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <MoñoNavidad className="order-contact-bow absolute -bottom-3 left-1/2 w-10 -translate-x-1/2 sm:w-14" />
              </div>

              <p className="order-contact-kicker mt-1 whitespace-nowrap text-[6px] font-bold tracking-[0.12em] text-[#C9A227] uppercase sm:text-[9px]">
                ¡Bienvenidos a una Navidad llena de sabor!
              </p>
              <h2 className="order-contact-title animate-brillo mt-0.5 whitespace-nowrap font-display text-sm leading-tight tracking-tight text-[#F5D77A] sm:text-2xl">
                Haz tu pedido navideño
              </h2>
              <p className="order-contact-subtitle mt-0.5 text-[8px] text-[#EAE2D6]/85 sm:text-[10px]">
                Atención personalizada en nuestro local de Guayaquil
              </p>
            </div>

            <div className="order-contact-panel relative z-20 shrink-0 rounded-xl border-2 border-[#C9A227]/70 bg-black/40 p-1.5 shadow-[0_0_25px_rgba(201,162,39,0.25)] backdrop-blur-sm sm:p-3">
              <div className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 border-t-2 border-l-2 border-[#C9A227]" />
              <div className="pointer-events-none absolute top-1.5 right-1.5 h-3 w-3 border-t-2 border-r-2 border-[#C9A227]" />
              <div className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b-2 border-l-2 border-[#C9A227]" />
              <div className="pointer-events-none absolute right-1.5 bottom-1.5 h-3 w-3 border-r-2 border-b-2 border-[#C9A227]" />

              <div className="order-contact-grid grid grid-cols-2 gap-1.5 sm:gap-2">
                <div className="order-contact-tile rounded-lg border border-[#C9A227]/35 bg-[#C9A227]/10 p-1.5 sm:p-2">
                  <p className="order-contact-label flex items-center gap-1 text-[7px] font-bold tracking-wider text-[#F5D77A] uppercase sm:text-[9px]">
                    <span>📞</span>
                    Teléfono
                  </p>
                  <a
                    href={`tel:+${contacto.whatsapp}`}
                    className="order-contact-value pointer-events-auto relative z-30 mt-0.5 block text-[9px] font-semibold text-[#EAE2D6] underline decoration-[#C9A227] underline-offset-2 sm:text-xs"
                  >
                    {contacto.telefonoVisible}
                  </a>
                </div>

                <div className="order-contact-tile rounded-lg border border-[#C9A227]/35 bg-[#C9A227]/10 p-1.5 sm:p-2">
                  <p className="order-contact-label flex items-center gap-1 text-[7px] font-bold tracking-wider text-[#F5D77A] uppercase sm:text-[9px]">
                    <span>💳</span>
                    Formas de pago
                  </p>
                  <p className="order-contact-value mt-0.5 text-[8px] text-[#EAE2D6]/90 sm:text-[10px]">
                    Consultar por WhatsApp
                  </p>
                </div>

                <div className="order-contact-tile col-span-2 rounded-lg border border-[#C9A227]/35 bg-[#C9A227]/10 p-1.5 sm:p-2">
                  <p className="order-contact-label mb-0.5 flex items-center gap-1 text-[7px] font-bold tracking-wider text-[#F5D77A] uppercase sm:text-[9px]">
                    <span>📍</span>
                    Dirección
                  </p>
                  <a
                    href={contacto.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="order-contact-detail pointer-events-auto relative z-30 block break-words text-[8px] leading-tight text-[#EAE2D6] underline decoration-[#C9A227] underline-offset-2 sm:text-[10px]"
                  >
                    {contacto.direccion}
                  </a>
                </div>

                <div className="order-contact-tile col-span-2 rounded-lg border border-[#C9A227]/35 bg-[#C9A227]/10 p-1.5 sm:p-2">
                  <p className="order-contact-label mb-0.5 flex items-center gap-1 text-[7px] font-bold tracking-wider text-[#F5D77A] uppercase sm:text-[9px]">
                    <span>🕒</span>
                    Horario de atención
                  </p>
                  <div className="order-contact-hours space-y-0.5 text-[8px] sm:text-[9px]">
                    {contacto.horarios.map((horario) => (
                      <div
                        key={horario.dia}
                        className="grid grid-cols-[1fr_auto] gap-2"
                      >
                        <span>{horario.dia}</span>
                        <span className="text-right text-[#EAE2D6]/85">
                          {horario.hora}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </div>

            <div className="order-contact-footer relative z-20 shrink-0 space-y-0.5 text-center">
              <p className="order-contact-question text-[7px] text-[#EAE2D6]/90 sm:text-[10px]">
                ¿Te interesó algún producto?
              </p>
              <a
                href={pedidoWaLink}
                target="_blank"
                rel="noreferrer"
                className="order-contact-button pointer-events-auto relative z-30 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#F5D77A] bg-gradient-to-r from-[#C9A227] via-[#F5D77A] to-[#C9A227] px-2 py-1.5 text-center text-[9px] leading-tight font-bold tracking-wide text-[#4A1215] uppercase shadow-[0_0_30px_rgba(201,162,39,0.6)] transition hover:from-[#F5D77A] hover:to-[#C9A227] sm:py-2.5 sm:text-xs"
              >
                <span>💬</span>
                ¿Te interesó algún producto? Pregunta ya y no te quedes sin el tuyo
              </a>
              <p className="order-contact-credit text-[7px] tracking-[0.2em] text-[#EAE2D6]/60 uppercase sm:text-[8px]">
                FriCarnes Gourmet · Guayaquil · {branding.anio}
              </p>
            </div>
          </div>

          <div className="book-page relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[#C9A227]/30 bg-[#4A1215] p-8 text-center text-[#EAE2D6]">
            <div className="pointer-events-none absolute inset-3 border border-[#C9A227]/45" />
            <div className="relative z-10">
              <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border border-[#C9A227]/70">
                <span className="font-display text-5xl font-bold text-[#C9A227]">
                  FG
                </span>
              </div>
              <h2 className="font-display text-3xl text-[#C9A227]">
                Gracias por elegirnos
              </h2>
              <p className="mt-3 text-sm text-[#EAE2D6]/80">
                {branding.nombre} · Navidad {branding.anio}
              </p>
            </div>
          </div>
        </div>
      </div>

      {initError && (
        <p role="alert" className="max-w-xl text-center text-sm text-red-200">
          No se pudo cargar el catálogo interactivo: {initError}
        </p>
      )}
      <SoundManager />
    </div>
  );
}
