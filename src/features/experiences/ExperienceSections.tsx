import Link from "next/link";
import { Eyebrow } from "@/shared/components/Eyebrow";
import { Photo } from "@/shared/components/Photo";
import { photos } from "@/content/media";
import { moments, occasions } from "./content";
import { CookingScenes } from "./CookingScenes";
export function ExperienceSections() {
  return (
    <>
      <section id="experiencias" className="dark-section section-space">
        <div className="shell experience-grid">
          <div>
            <Eyebrow>La experiencia gastronómica</Eyebrow>
            <h2>
              Una experiencia que se disfruta <em>momento a momento.</em>
            </h2>
            <p>
              Así podría recorrer tu mesa una experiencia de Alma de Fuego. Tú y el equipo acuerdan
              cuántos momentos habrá y qué se sirve en cada uno.
            </p>
            <div className="moments-photo">
              <Photo photo={photos.bread} />
            </div>
            <Link className="button filled" href="/contacto">
              Explorar los cuatro menús
            </Link>
          </div>
          <ol className="moments">
            {moments.map((moment, index) => (
              <li key={moment.title}>
                <span className="number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{moment.title}</h3>
                  <p>{moment.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CookingScenes />
      <section className="section-space shell">
        <Eyebrow>Personaliza tu experiencia</Eyebrow>
        <h2>
          Dos caminos <em>hacia tu mesa.</em>
        </h2>
        <div className="choices">
          {[
            {
              title: "A tu gusto",
              text: "Elige los sabores que te gustan y construye con el equipo una secuencia propia.",
              photo: photos.slicedCut,
              value: "personalizar",
            },
            {
              title: "Déjate sorprender",
              text: "Confía en la creatividad de Juan para descubrir qué llega en cada momento.",
              photo: photos.grill,
              value: "sorpresa",
            },
          ].map((item) => (
            <article key={item.value}>
              <Photo photo={item.photo} />
              <div className="choice-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="text-link" href={`/contacto?preferencia=${item.value}`}>
                  Diseñar mi experiencia
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="occasions">
          <div>
            <Eyebrow>Eventos y ocasiones</Eyebrow>
            <h3>¿Qué vas a celebrar?</h3>
            <p>Algunas ideas para empezar a diseñar tu encuentro.</p>
          </div>
          <ul>
            {occasions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
