import { useEffect, useRef, useState } from "react";
import type { PageFlip as PageFlipInstance, SizeType } from "page-flip";
import ProductCard from "./ProductCard";
import type { Producto } from "../data/productos";

const PRODUCTS_PER_PAGE = 4;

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

export default function BookFlip({ productos }: { productos: Producto[] }) {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const flipRef = useRef<PageFlipInstance | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);
  const [initError, setInitError] = useState<string | null>(null);
  const paginasProductos: Producto[][] = [];

  for (let index = 0; index < productos.length; index += PRODUCTS_PER_PAGE) {
    paginasProductos.push(productos.slice(index, index + PRODUCTS_PER_PAGE));
  }

  useEffect(() => {
    let mounted = true;
    let pageFlip: PageFlipInstance | null = null;
    let bookElement: HTMLDivElement | null = null;
    let pages: HTMLElement[] = [];
    setInitError(null);

    const initialize = async () => {
      try {
        const { PageFlip } = await import("page-flip");
        bookElement = bookRef.current;
        if (!mounted || !bookElement) return;

        pages = Array.from(bookElement.querySelectorAll<HTMLElement>(".book-page"));
        if (pages.length === 0) {
          throw new Error("No se encontraron páginas para inicializar el libro.");
        }

        pageFlip = new PageFlip(bookElement, {
          width: 430,
          height: 610,
          size: "stretch" as SizeType,
          minWidth: 260,
          maxWidth: 460,
          minHeight: 380,
          maxHeight: 640,
          autoSize: true,
          showCover: false,
          maxShadowOpacity: 0.7,
          drawShadow: true,
          flippingTime: 950,
          usePortrait: true,
          mobileScrollSupport: true,
          swipeDistance: 15,
          showPageCorners: true,
          disableFlipByClick: false,
        });

        pageFlip.on("flip", (event) => {
          if (typeof event.data === "number") {
            setPage(Math.min(pages.length, Math.max(1, event.data + 1)));
          }
        });
        pageFlip.loadFromHTML(pages);
        flipRef.current = pageFlip;
        setTotal(pages.length);
        setPage(pageFlip.getCurrentPageIndex() + 1);
      } catch (error) {
        if (pageFlip && bookElement) {
          destroyPageFlip(pageFlip, bookElement, pages);
          pageFlip = null;
        }
        if (mounted) {
          const message =
            error instanceof Error ? error.message : "Error desconocido al cargar el libro.";
          setInitError(message);
        }
        console.error("No se pudo inicializar el libro interactivo.", error);
      }
    };

    void initialize();

    return () => {
      mounted = false;
      if (flipRef.current === pageFlip) {
        flipRef.current = null;
      }
      if (pageFlip && bookElement) {
        destroyPageFlip(pageFlip, bookElement, pages);
      }
    };
  }, [productos]);

  const progress = total > 0 ? Math.round((page / total) * 100) : 0;

  return (
    <div className="flex w-full flex-col items-center gap-4 px-2">
      <div className="flex items-center justify-center gap-3 rounded-full border border-[#C9A227]/30 bg-[#5C1A1B]/90 px-4 py-1.5 text-xs text-[#F3EADB]/90 shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={() => flipRef.current?.flipPrev()}
          className="px-2 transition hover:text-[#C9A227]"
          aria-label="Página anterior"
        >
          ◀
        </button>
        <span className="min-w-[90px] text-center text-[11px] font-semibold tracking-widest tabular-nums text-[#C9A227]">
          {progress}% · {page}/{total}
        </span>
        <button
          type="button"
          onClick={() => flipRef.current?.flipNext()}
          className="px-2 transition hover:text-[#C9A227]"
          aria-label="Página siguiente"
        >
          ▶
        </button>
      </div>

      <div className="relative flex w-full max-w-[960px] items-center justify-center">
        <div className="pointer-events-none absolute -bottom-6 left-1/2 h-10 w-[80%] -translate-x-1/2 rounded-full bg-black/70 blur-2xl" />
        <div
          ref={bookRef}
          className="relative mx-auto w-full"
          style={{ height: "min(72vh, 630px)" }}
        >
          <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#5C1A1B]/20 bg-[#F3EADB] p-7 text-[#5C1A1B]">
            <div className="pointer-events-none absolute inset-3 border border-[#C9A227]/45" />
            <div className="relative z-10 my-auto text-center">
              <p className="text-[10px] font-bold tracking-[0.35em] text-[#5C1A1B] uppercase">
                Fricarnes Gourmet
              </p>
              <div className="my-4 text-5xl">🎄🥩</div>
              <h2 className="font-display text-3xl leading-tight text-[#5C1A1B]">
                La Excelencia
                <br />
                en tu Mesa
              </h2>
              <div className="mx-auto my-4 h-px w-12 bg-[#C9A227]" />
              <p className="mx-auto max-w-[85%] text-xs leading-relaxed text-black/65">
                Selección premium de carnes, pollos y embutidos artesanales para
                una Navidad inolvidable.
              </p>
            </div>
            <div className="relative z-10 text-center text-[9px] tracking-[0.3em] text-[#5C1A1B]/50 uppercase">
              Edición Especial 2026
            </div>
          </div>

          <div className="book-page relative h-full w-full overflow-hidden border border-[#5C1A1B]/20 bg-[#F3EADB] text-[#5C1A1B] shadow-2xl">
            <div className="pointer-events-none absolute inset-3 z-20 border border-[#C9A227]/40 sm:inset-4" />
            <div className="absolute inset-x-5 top-8 bottom-32 overflow-hidden sm:inset-x-8 sm:top-10 sm:bottom-36">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
                alt="Carnes premium"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b0d0e] via-transparent to-black/30" />
              <span className="absolute top-3 left-3 font-display text-6xl font-bold text-[#C9A227] drop-shadow-lg">
                26
              </span>
              <span className="absolute top-4 right-4 text-[9px] tracking-[0.3em] text-white/85 uppercase">
                Edición Navideña
              </span>
            </div>
            <div className="absolute right-6 bottom-5 left-6 z-30 border-l-4 border-[#C9A227] bg-[#5C1A1B] p-4 text-[#F3EADB] shadow-2xl">
              <p className="text-[9px] font-bold tracking-[0.3em] text-[#C9A227] uppercase">
                Fricarnes Gourmet
              </p>
              <h1 className="mt-1 font-display text-3xl leading-none text-[#F3EADB]">
                CATÁLOGO NAVIDEÑO
              </h1>
            </div>
          </div>

          {paginasProductos.map((grupo, pageIndex) => (
            <div
              key={pageIndex}
              className="book-page relative flex h-full min-h-0 w-full flex-col overflow-hidden border border-[#5C1A1B]/20 bg-[#F3EADB] p-3 sm:p-4"
            >
              <div className="mb-2.5 flex shrink-0 items-center justify-between border-b border-[#5C1A1B]/20 pb-1.5">
                <span className="text-[9px] font-bold tracking-[0.3em] text-[#5C1A1B] uppercase">
                  Selección Premium
                </span>
                <span className="font-display text-lg font-bold text-[#C9A227]">
                  {String(pageIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 sm:grid-cols-3">
                {grupo[0] && (
                  <ProductCard
                    producto={grupo[0]}
                    index={pageIndex * PRODUCTS_PER_PAGE}
                    variant="hero"
                  />
                )}
                {grupo[1] && (
                  <ProductCard
                    producto={grupo[1]}
                    index={pageIndex * PRODUCTS_PER_PAGE + 1}
                    variant="medium"
                  />
                )}
                {grupo[3] && (
                  <div className="col-span-1 row-span-1 min-h-0">
                    <ProductCard
                      producto={grupo[3]}
                      index={pageIndex * PRODUCTS_PER_PAGE + 3}
                      variant="small"
                    />
                  </div>
                )}
                {grupo[2] && (
                  <div className="col-span-1 row-span-1 min-h-0 sm:col-span-2">
                    <ProductCard
                      producto={grupo[2]}
                      index={pageIndex * PRODUCTS_PER_PAGE + 2}
                      variant="large"
                    />
                  </div>
                )}
              </div>

              <div className="mt-1.5 shrink-0 text-right text-[8px] tracking-[0.25em] text-[#5C1A1B]/50 uppercase">
                Fricarnes Gourmet · Navidad 2026
              </div>
            </div>
          ))}

          <div className="book-page relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#C9A227]/30 bg-[#5C1A1B] p-7 text-[#F3EADB]">
            <div className="text-center">
              <span className="text-3xl">🎄✨</span>
              <h3 className="mt-2 font-display text-2xl text-[#C9A227]">
                ¡Felices Fiestas!
              </h3>
              <p className="mt-1 text-xs text-[#F3EADB]/80">
                Gracias por elegir Fricarnes Gourmet
              </p>
            </div>
            <div className="space-y-2.5 rounded-xl border border-[#C9A227]/30 bg-black/20 p-5 text-left text-xs">
              <p>
                <strong className="text-[#C9A227]">WhatsApp:</strong> +593 99 999 9999
              </p>
              <p>
                <strong className="text-[#C9A227]">Ubicación:</strong> Quito, Ecuador
              </p>
              <p>
                <strong className="text-[#C9A227]">Pago:</strong> Transferencia / Efectivo
              </p>
            </div>
            <p className="text-center text-[9px] tracking-[0.25em] text-[#F3EADB]/60 uppercase">
              Catálogo Digital · 2026
            </p>
          </div>
        </div>
      </div>
      {initError && (
        <p role="alert" className="max-w-xl text-center text-sm text-red-200">
          No se pudo cargar el catálogo interactivo: {initError}
        </p>
      )}
    </div>
  );
}
