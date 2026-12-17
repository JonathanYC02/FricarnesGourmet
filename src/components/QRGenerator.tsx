import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";
import { publicAsset } from "../publicAsset";

export default function QRGenerator() {
  const ref = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    const qr = new QRCodeStyling({
      width: 600,
      height: 600,
      type: "svg",
      data: "https://jonathanyc02.github.io/FricarnesGourmet/",
      image: publicAsset("/marca/logo-original.jpg"),
      margin: 20,
      qrOptions: {
        errorCorrectionLevel: "H",
      },
      imageOptions: {
        crossOrigin: "anonymous",
        margin: 10,
        imageSize: 0.35,
      },
      dotsOptions: {
        color: "#4A1215",
        type: "rounded",
        gradient: {
          type: "linear",
          rotation: Math.PI / 4,
          colorStops: [
            { offset: 0, color: "#4A1215" },
            { offset: 1, color: "#C9A227" },
          ],
        },
      },
      backgroundOptions: {
        color: "#EAE2D6",
      },
      cornersSquareOptions: {
        color: "#4A1215",
        type: "extra-rounded",
      },
      cornersDotOptions: {
        color: "#C9A227",
        type: "dot",
      },
    });

    if (ref.current) {
      qr.append(ref.current);
    }
    qrRef.current = qr;
  }, []);

  const descargar = (ext: "png" | "svg") => {
    qrRef.current?.download({ extension: ext });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div ref={ref} className="rounded-2xl border-4 border-[#C9A227] shadow-xl" />
      <div className="flex gap-2">
        <button
          onClick={() => descargar("png")}
          className="rounded-full bg-[#4A1215] px-4 py-2 text-xs font-bold text-[#EAE2D6] hover:bg-[#C9A227] hover:text-[#4A1215] transition"
        >
          Descargar PNG
        </button>
        <button
          onClick={() => descargar("svg")}
          className="rounded-full bg-[#C9A227] px-4 py-2 text-xs font-bold text-[#4A1215] hover:bg-[#4A1215] hover:text-[#EAE2D6] transition"
        >
          Descargar SVG
        </button>
      </div>
      <p className="text-xs text-[#4A1215]/70">
        Escanea para abrir el catálogo navideño
      </p>
    </div>
  );
}