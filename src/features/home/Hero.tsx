import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ChevronDown, UtensilsCrossed } from "lucide-react";
import { photos } from "@/content/media";
import { Eyebrow } from "@/shared/components/Eyebrow";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <Image
          src={photos.porkBelly.src}
          alt="Chicharrón servido sobre una tabla de madera"
          className="hero-photo"
          fill
          sizes="100vw"
          preload
        />
      </div>
      <div className="hero-shade" />
      <div className="shell hero-body">
        <Eyebrow>Parrilla · Barril · Experiencias</Eyebrow>
        <h1 id="hero-title">
          Hay momentos
          <br />
          que solo el fuego
          <br />
          <em>sabe crear.</em>
        </h1>
        <p className="hero-description">
          Llevamos el arte de la parrilla y el barril hasta tu evento, creando experiencias
          gastronómicas con alma, creatividad y amor.
        </p>
        <div className="hero-actions">
          <Link className="button filled" href="/contacto">
            <UtensilsCrossed size={17} />
            Diseña tu experiencia
          </Link>
          <a className="essence-link" href="#esencia">
            <span className="play-ring">
              <ChevronDown size={15} />
            </span>
            Descubre nuestra esencia
          </a>
        </div>
      </div>
      <div className="hero-foot shell">
        <a className="scroll-cue" href="#esencia">
          <ArrowDown size={18} />
          <span>Desliza para descubrir</span>
        </a>
      </div>
    </section>
  );
}
