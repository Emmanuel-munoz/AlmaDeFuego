import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/config/site";
export const metadata: Metadata = {
  metadataBase: site.origin ? new URL(site.origin) : null,
  title: {
    default: "Alma de Fuego | Parrilla y barril para eventos",
    template: "%s | Alma de Fuego",
  },
  description: site.description,
  icons: { icon: "/brand/monograma-af.svg" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: site.name,
    title: "Alma de Fuego",
    description: site.description,
    ...(site.origin && {
      images: [new URL("/images/tabla-de-chicharrones.webp", site.origin).href],
    }),
  },
  twitter: { card: "summary_large_image", title: "Alma de Fuego", description: site.description },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
