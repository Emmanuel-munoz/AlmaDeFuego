import type { Metadata } from "next";
import { Eyebrow } from "@/shared/components/Eyebrow";
// import { QuoteForm } from "@/features/quotes/QuoteForm";
// import { ContactLinks } from "@/shared/components/ContactLinks";
// import { preferences } from "@/features/quotes/quote";
import { inquiryUrl } from "@/config/contact";
import { site } from "@/config/site";
const description =
  "El formulario de cotización estará disponible próximamente. Consulta por tu evento en WhatsApp.";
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
export default function Contact() {
  return (
    <section className="shell coming-soon">
      <Eyebrow>Cotiza tu evento</Eyebrow>
      <h1>Próximamente</h1>
      <p>
        Estamos preparando el formulario de cotización. Mientras tanto, cuéntanos por WhatsApp qué
        tienes en mente para tu evento.
      </p>
      <a className="button filled" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
        Contactar por WhatsApp
      </a>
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
