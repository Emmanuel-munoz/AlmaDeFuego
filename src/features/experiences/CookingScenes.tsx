"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Play } from "lucide-react";
import { cookingScenes } from "@/content/media";
import { Eyebrow } from "@/shared/components/Eyebrow";
import { VideoSources } from "@/shared/components/VideoSources";

export function CookingScenes() {
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");
  const player = useRef<HTMLVideoElement>(null);
  const scene = cookingScenes[active];
  function playScene(index: number) {
    flushSync(() => {
      setNotice("");
      setActive(index);
    });
    const video = player.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    void video.play().catch((error: DOMException) => {
      if (error.name !== "AbortError" && video === player.current)
        setNotice("Puedes abrir el clip en formato MP4.");
    });
  }
  return (
    <section className="cooking-scenes section-space" aria-labelledby="scenes-heading">
      <div className="shell scene-layout">
        <div className="scene-index">
          <Eyebrow>En la cocina de Juan</Eyebrow>
          <h2 id="scenes-heading">
            Del fuego <em>a la tabla.</em>
          </h2>
          <p>
            Tres tomas desde el otro lado de la parrilla. Acércate a las brasas, mira el corte por
            dentro y acompaña el último toque antes de servir.
          </p>
          <div className="scene-list" role="group" aria-label="Escenas de cocina">
            {cookingScenes.map((item, i) => (
              <button
                type="button"
                key={item.src}
                aria-pressed={i === active}
                aria-controls="scene-player"
                aria-label={`Ver escena: ${item.caption}`}
                onClick={() => playScene(i)}
              >
                <Image src={item.poster} alt="" width={58} height={58} />
                <span>{item.caption}</span>
                <Play size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <figure className="scene-figure">
          <video
            ref={player}
            id="scene-player"
            key={scene.src}
            poster={scene.poster}
            controls
            playsInline
            preload="none"
            aria-label={scene.caption}
            aria-describedby="scene-description"
            onPlaying={() => setNotice("")}
          >
            <VideoSources mp4={scene.src} />
          </video>
          <figcaption id="scene-description" className="sr-only">
            {scene.alt}
          </figcaption>
          {notice && (
            <p role="status">
              {notice}{" "}
              <a className="text-link" href={scene.src}>
                Abrir video
              </a>
            </p>
          )}
        </figure>
      </div>
    </section>
  );
}
