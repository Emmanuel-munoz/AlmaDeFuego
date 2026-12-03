import { Hero } from "@/features/home/Hero";
import { Essence } from "@/features/home/Essence";
import { ExperienceSections } from "@/features/experiences/ExperienceSections";
import { Gallery } from "@/features/gallery/Gallery";
import { Story } from "@/features/home/Story";
import { site } from "@/config/site";
export const metadata = { alternates: site.origin ? { canonical: "/" } : undefined };
const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Catering de parrilla y barril para eventos privados",
  provider: { "@type": "Organization", name: site.name, url: site.origin },
};
export default function Home() {
  return (
    <>
      <Hero />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }}
      />
      <Essence />
      <ExperienceSections />
      <Gallery />
      <Story />
    </>
  );
}
