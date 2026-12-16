import { useEffect } from "react";
import { publicAsset } from "../publicAsset";

export default function SoundManager() {
  useEffect(() => {
    const intro = new Audio(publicAsset("/audio/background-music.mp3"));
    intro.loop = true;
    intro.volume = 0.1;
    intro.playbackRate = 0.75;
    intro.preload = "auto";

    let unlocked = false;

    const tryPlay = () => {
      if (unlocked) return;
      const promise = intro.play();
      if (promise) {
        promise
          .then(() => {
            unlocked = true;
            cleanup();
          })
          .catch(() => {
            // El navegador bloqueó el autoplay; esperamos interacción.
          });
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("click", tryPlay);
      window.removeEventListener("keydown", tryPlay);
      window.removeEventListener("scroll", tryPlay, true);
      window.removeEventListener("wheel", tryPlay);
    };

    // 1) Intento inmediato (algunos navegadores/Android lo permiten)
    tryPlay();

    // 2) Reintento en el primer gesto real del usuario
    window.addEventListener("pointerdown", tryPlay, { passive: true });
    window.addEventListener("touchstart", tryPlay, { passive: true });
    window.addEventListener("click", tryPlay, { passive: true });
    window.addEventListener("keydown", tryPlay);
    window.addEventListener("scroll", tryPlay, { passive: true, capture: true });
    window.addEventListener("wheel", tryPlay, { passive: true });

    return () => {
      cleanup();
      intro.pause();
      intro.src = "";
    };
  }, []);

  return null;
}