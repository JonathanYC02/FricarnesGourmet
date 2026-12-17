import QRGenerator from "./components/QRGenerator";

export default function QRPreview() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#EAE2D6] p-6">
      <QRGenerator />
    </main>
  );
}