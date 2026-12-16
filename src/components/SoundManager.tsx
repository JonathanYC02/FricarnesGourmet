import { useEffect } from "react";
import { publicAsset } from "../publicAsset";

export default function SoundManager() {
  useEffect(() => {
    const intro = new Audio(publicAsset("/audio/background-music.mp3"));
    intro.loop = true;
    intro.volume = 0.2;
    intro.playbackRate = 0.85;

    const playIntro = () => void intro.play().catch(() => {});

    playIntro();

    const activateOnInteraction = () => {
      playIntro();
      window.removeEventListener("pointerdown", activateOnInteraction);
      window.removeEventListener("keydown", activateOnInteraction);
    };

    window.addEventListener("pointerdown", activateOnInteraction);
    window.addEventListener("keydown", activateOnInteraction);

    return () => {
      window.removeEventListener("pointerdown", activateOnInteraction);
      window.removeEventListener("keydown", activateOnInteraction);
      intro.pause();
      intro.src = "";
    };
  }, []);

  return null;
}
