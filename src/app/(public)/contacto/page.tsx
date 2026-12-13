import type { Metadata } from "next";
import { Eyebrow } from "@/shared/components/Eyebrow";
// import { QuoteForm } from "@/features/quotes/QuoteForm";
// import { ContactLinks } from "@/shared/components/ContactLinks";
// import { preferences } from "@/features/quotes/quote";
import { MenuEstimator } from "@/features/quotes/MenuEstimator";
import { site } from "@/config/site";
const description =
  "Explora cuatro propuestas de parrilla y barril por momentos. Calcula un valor ilustrativo por asistentes y consulta los detalles con Juan.";
export const metadata: Metadata = {
  title: "Cotiza tu evento",
  alternates: site.origin ? { canonical: "/contacto" } : undefined,
  description,
  openGraph: {
    type: "website",
    locale: "es_CO",
    title: "Cotiza tu evento | Alma de Fuego",
    description,
    ...(site.origin && { images: [new URL("/images/equipo-en-servicio.webp", site.origin).href] }),
  },
  twitter: { card: "summary_large_image", title: "Cotiza tu evento | Alma de Fuego", description },
};
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ preferencia?: string | string[] }>;
}) {
  const { preferencia } = await searchParams;
  const preference =
    preferencia === "personalizar"
      ? "Quiero personalizar las preparaciones"
      : preferencia === "sorpresa"
        ? "Prefiero dejarme sorprender"
        : undefined;
  return (
    <section className="shell menu-page">
      <Eyebrow>Menús por momentos</Eyebrow>
      <h1>
        ¿Qué ponemos <em>al fuego?</em>
      </h1>
      <p className="menu-intro">
        Explora cuatro menús de muestra, desde la entrada hasta el postre. Cada menú tiene un valor
        ilustrativo por persona. Para estimar tu evento, multiplicamos ese valor por el número de
        asistentes.
      </p>
      <MenuEstimator preference={preference} />
    </section>
  );
}
// Reactivar esta página y sus imports cuando se confirmen los campos de cotización.
/*
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ preferencia?: string | string[] }>;
}) {
  const { preferencia } = await searchParams;
  const selected = preferences.find((item) => item.value === preferencia)?.value ?? "indefinida";
  return (
    <section className="shell contact section-space">
      <div className="contact-intro">
        <Eyebrow>Contacto y cotización</Eyebrow>
        <h1>
          Diseña <em>tu experiencia.</em>
        </h1>
        <p>
          Cuéntanos dónde, cuándo y con quién vas a celebrar. Con estos detalles podrás preparar y
          revisar tu solicitud.
        </p>
        <small>Los datos se mantienen en esta página hasta que decidas compartirlos.</small>
        <ContactLinks />
      </div>
      <div>
        <QuoteForm initialPreference={selected} />
      </div>
    </section>
  );
}
*/
