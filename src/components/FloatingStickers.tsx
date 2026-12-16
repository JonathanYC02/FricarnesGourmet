import { useEffect, useState } from "react";

const stickers = ["🎄", "🎅", "🎁", "⭐", "❄️", "🔔", "🦌", "🥂", "🍾"];

interface Sticker {
  id: number;
  emoji: string;
  top: number;
  left: number;
  rotate: number;
  size: number;
  createdAt: number;
}

export default function FloatingStickers() {
  const [items, setItems] = useState<Sticker[]>([]);

  useEffect(() => {
    let id = 0;
    const spawn = () => {
      const now = Date.now();
      const sticker: Sticker = {
        id: id++,
        emoji: stickers[Math.floor(Math.random() * stickers.length)],
        top: Math.random() * 80 + 5,
        left: Math.random() * 88 + 2,
        rotate: Math.random() * 40 - 20,
        size: Math.random() * 18 + 22,
        createdAt: now,
      };

      setItems((current) => [
        ...current.filter((item) => now - item.createdAt < 4000),
        sticker,
      ].slice(-6));
    };

    spawn();
    const intervalId = window.setInterval(spawn, 1800);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[15] overflow-hidden">
      {items.map((sticker) => (
        <span
          key={sticker.id}
          className="absolute animate-[fadeSticker_4s_ease-in-out_forwards] drop-shadow-[0_0_8px_rgba(201,162,39,0.7)]"
          style={{
            top: `${sticker.top}%`,
            left: `${sticker.left}%`,
            fontSize: `${sticker.size}px`,
            rotate: `${sticker.rotate}deg`,
          }}
        >
          {sticker.emoji}
        </span>
      ))}
    </div>
  );
}
