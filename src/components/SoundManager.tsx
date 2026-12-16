import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import type { PageFlip as PageFlipInstance } from "page-flip";
import { publicAsset } from "../publicAsset";

interface SoundManagerProps {
  pageFlipRef: MutableRefObject<PageFlipInstance | null>;
}

export default function SoundManager({ pageFlipRef }: SoundManagerProps) {
  const introRef = useRef<HTMLAudioElement | null>(null);
  const flipRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const intro = new Audio(publicAsset("/audio/intro-ratatouille.mp3"));
    intro.loop = true;
    intro.volume = 0.2;
    intro.playbackRate = 0.85;
    introRef.current = intro;

    const flip = new Audio(publicAsset("/audio/page-flip.mp3"));
    flip.volume = 0.2;
    flip.playbackRate = 0.85;
    flipRef.current = flip;

    const playIntro = () => {
      void intro.play().catch(() => {});
    };

    playIntro();

    const activateOnInteraction = () => {
      playIntro();
      window.removeEventListener("pointerdown", activateOnInteraction);
      window.removeEventListener("keydown", activateOnInteraction);
    };

    window.addEventListener("pointerdown", activateOnInteraction);
    window.addEventListener("keydown", activateOnInteraction);

    let timeoutId = 0;
    let flipHandlerAttached = false;
    const attachFlipSound = () => {
      const pageFlip = pageFlipRef.current;
      if (!pageFlip || flipHandlerAttached) {
        if (!flipHandlerAttached) {
          timeoutId = window.setTimeout(attachFlipSound, 500);
        }
        return;
      }

      pageFlip.on("flip", () => {
        flip.currentTime = 0;
        void flip.play().catch(() => {});
      });
      flipHandlerAttached = true;
    };

    timeoutId = window.setTimeout(attachFlipSound, 500);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("pointerdown", activateOnInteraction);
      window.removeEventListener("keydown", activateOnInteraction);
      intro.pause();
      intro.src = "";
      flip.pause();
      flip.src = "";
    };
  }, [pageFlipRef]);

  return null;
}
