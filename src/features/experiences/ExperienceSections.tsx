import Link from "next/link";
import { Eyebrow } from "@/shared/components/Eyebrow";
import { Photo } from "@/shared/components/Photo";
import { photos } from "@/content/media";
import { moments, occasions } from "./content";
import { CookingScenes } from "./CookingScenes";
import { menus } from "@/features/quotes/menus";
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
              Cada menú propone un recorrido desde la entrada hasta el postre. Estos son algunos de
              los momentos que llegan a la mesa.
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
        <Eyebrow>Menús de muestra</Eyebrow>
        <h2>
          Dos menús para <em>abrir el apetito.</em>
        </h2>
        <div className="choices">
          {menus
            .filter((menu) => menu.id === "patio" || menu.id === "barril")
            .map((menu) => (
              <article key={menu.id}>
                <Photo photo={menu.id === "patio" ? photos.slicedCut : photos.barrel} />
                <div className="choice-copy">
                  <h3>{menu.name}</h3>
                  <p>
                    {menu.courses.length} momentos. {menu.description}
                  </p>
                  <Link
                    className="text-link"
                    href={`/contacto?menu=${menu.id}`}
                    aria-label={`Ver menú y estimar precio: ${menu.name}`}
                  >
                    Ver menú y estimar precio
                  </Link>
                </div>
              </article>
            ))}
        </div>
        <div className="occasions">
          <div>
            <Eyebrow>Eventos y ocasiones</Eyebrow>
            <h3>¿Qué vas a celebrar?</h3>
            <p>Ocasiones para reunir a los tuyos alrededor de la parrilla.</p>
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
