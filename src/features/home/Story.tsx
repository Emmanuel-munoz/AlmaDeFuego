import { steps } from "@/features/experiences/content";
import { questions, testimonials } from "./content";
import { Accordion } from "@/shared/components/Accordion";
import { Eyebrow } from "@/shared/components/Eyebrow";
import { Photo } from "@/shared/components/Photo";
import { photos } from "@/content/media";
import Link from "next/link";
export function Story() {
  return (
    <>
      <section className="section-space shell story-grid" id="nosotros">
        <figure className="founder-portrait">
          <Photo photo={photos.founderPortrait} />
          <figcaption>Juan, durante el servicio</figcaption>
        </figure>
        <div className="founder-story">
          <Eyebrow>El alma detrás del fuego</Eyebrow>
          <h2>
            Juan, el creador de <em>Alma de Fuego.</em>
          </h2>
          <p>
            Juan creó Alma de Fuego para llevar la cocina de parrilla y barril al lugar donde te
            reúnes con los tuyos. Aquí lo ves junto al barril, con una bandeja lista para compartir.
          </p>
          <p>
            En sus menús, cada preparación tiene su turno: primero llegan los bocados de entrada,
            luego los platos de la parrilla y, al final, el postre.
          </p>
          <Link className="text-link" href="/contacto">
            Explorar los menús
          </Link>
        </div>
      </section>
      <section className="process section-space">
        <div className="shell">
          <Eyebrow>Cómo funciona</Eyebrow>
          <h2>
            De la conversación <em>a la celebración.</em>
          </h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step}>
                <span className="number">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Testimonials entries={testimonials} />
      <section className="section-space shell faq-grid">
        <div>
          <Eyebrow>Antes de encontrarnos</Eyebrow>
          <h2>
            Preguntas <em>frecuentes.</em>
          </h2>
        </div>
        <Accordion items={questions} />
      </section>
      <section className="final-cta">
        <Photo photo={photos.cups} sizes="100vw" />
        <div className="shell">
          <h2>
            Tu próximo gran momento <em>comienza con una brasa.</em>
          </h2>
          <p>
            Cuéntanos qué tienes en mente y construyamos juntos una experiencia que tus invitados no
            olvidarán.
          </p>
          <Link className="button filled" href="/contacto">
            Planeemos tu evento
          </Link>
        </div>
      </section>
    </>
  );
}
function Testimonials({ entries }: { entries: typeof testimonials }) {
  if (!entries.length) return null;
  return (
    <section className="shell section-space">
      <h2>Alrededor de nuestra mesa</h2>
      {entries.map((item) => (
        <figure key={item.quote}>
          <blockquote>{item.quote}</blockquote>
          <figcaption>{item.author}</figcaption>
        </figure>
      ))}
    </section>
  );
}
