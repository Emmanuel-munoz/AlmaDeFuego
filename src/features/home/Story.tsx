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
        <div>
          <Eyebrow>El alma detrás del fuego</Eyebrow>
          <h2>
            Detrás de cada brasa, <em>hay una historia.</em>
          </h2>
          <div className="team-photo">
            <Photo photo={photos.team} />
          </div>
        </div>
        <div className="author-copy">
          <h3>Sebastián</h3>
          <p>
            Sebastián lidera las preparaciones de Alma de Fuego. Su creatividad toma forma en la
            parrilla y el barril, tanto al dar vida a los sabores que eliges como al diseñar un
            plato que descubres por primera vez.
          </p>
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
