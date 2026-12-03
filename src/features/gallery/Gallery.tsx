"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { VideoSources } from "@/shared/components/VideoSources";
import Image from "next/image";
import { Expand, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/content/media";
import { Eyebrow } from "@/shared/components/Eyebrow";
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [playbackNotice, setPlaybackNotice] = useState("");
  function selectItem(next: number) {
    flushSync(() => {
      setIndex(next);
      setPlaybackNotice("");
    });
    if (!dialog.current?.open) dialog.current?.showModal();
    const player = dialog.current?.querySelector("video");
    void player?.play().catch((error: DOMException) => {
      if (error.name !== "AbortError" && dialog.current?.open && player.isConnected)
        setPlaybackNotice(
          error.name === "NotAllowedError"
            ? "Pulsa reproducir en los controles del video."
            : "No se pudo reproducir este video.",
        );
    });
  }
  const selected = gallery[index];
  function move(step: number) {
    selectItem((index + step + gallery.length) % gallery.length);
  }
  return (
    <section className="gallery-section section-space" id="galeria">
      <div className="shell">
        <div className="section-intro">
          <div>
            <Eyebrow>Galería gastronómica</Eyebrow>
            <h2>
              El fuego, <em>de cerca.</em>
            </h2>
          </div>
          <p>Fotografías y videos de nuestras preparaciones y del equipo en servicio.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, i) => (
            <button
              key={item.src}
              className="gallery-tile"
              aria-label={`${item.type === "video" ? "Reproducir" : "Ampliar"}: ${item.caption}`}
              onClick={() => selectItem(i)}
            >
              <Image
                fill
                src={item.type === "image" ? item.src : item.poster}
                sizes="(max-width: 767px) 92vw, 40vw"
                alt={item.alt}
              />
              <span className="tile-caption">
                {item.caption}
                {item.type === "video" ? (
                  <>
                    <span>Ver video</span>
                    <Play size={17} />
                  </>
                ) : (
                  <Expand size={17} />
                )}
              </span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          className="lightbox"
          aria-labelledby="lightbox-title"
          onClose={() => dialog.current?.querySelector("video")?.pause()}
          onClick={(event) => {
            if (event.target === dialog.current) dialog.current?.close();
          }}
          onKeyDown={(event) => {
            if (event.target instanceof HTMLVideoElement) return;
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}
        >
          <div className="lightbox-inner">
            <button
              className="close-lightbox"
              aria-label="Cerrar galería"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <div className="lightbox-media">
              {selected.type === "image" ? (
                <Image fill src={selected.src} alt={selected.alt} sizes="90vw" />
              ) : (
                <video
                  playsInline
                  preload="none"
                  key={selected.src}
                  controls
                  poster={selected.poster}
                  aria-label={selected.alt}
                  onPlaying={() => setPlaybackNotice("")}
                >
                  <VideoSources mp4={selected.src} />
                </video>
              )}
            </div>
            {playbackNotice && selected.type === "video" && (
              <p role="status" className="playback-notice">
                {playbackNotice} <a href={selected.src}>Abrir video MP4</a>
              </p>
            )}
            <div className="lightbox-caption">
              <button aria-label="Anterior en galería" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <h3 id="lightbox-title">{selected.caption}</h3>
              <button aria-label="Siguiente en galería" onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
