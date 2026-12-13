import { Eyebrow } from "@/shared/components/Eyebrow";
import { Photo } from "@/shared/components/Photo";
import { photos } from "@/content/media";
export function Essence() {
  return (
    <section id="esencia" className="essence section-space">
      <div className="shell essence-grid">
        <div className="essence-image service-portrait">
          <Photo photo={photos.founderServing} />
        </div>
        <div className="essence-copy">
          <Eyebrow>Nuestra esencia</Eyebrow>
          <h2>
            No solo cocinamos.
            <br />
            <em>Creamos momentos.</em>
          </h2>
          <p>
            El fuego es nuestro punto de encuentro. Alrededor de la parrilla y el barril, cada
            preparación invita a hacer una pausa, acercarse a la mesa y compartir.
          </p>
          <p>
            Llevamos esa cocina al lugar de tu celebración y construimos contigo una experiencia que
            habla de tus gustos y de las personas que te acompañan.
          </p>
          <a className="text-link" href="#nosotros">
            Conoce a Juan
          </a>
        </div>
      </div>
    </section>
  );
}
