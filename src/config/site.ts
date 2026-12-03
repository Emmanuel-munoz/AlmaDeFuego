import { inquiryUrl } from "./contact";
export const site = {
  name: "Alma de Fuego",
  slogan:
    "Llevamos una deliciosa experiencia de parrilla y barril a tu evento especial. Una parrillada creada con alma y amor.",
  description:
    "Experiencias gastronómicas de parrilla y barril para eventos privados. Diseña junto a Sebastián una celebración que se disfruta momento a momento.",
  navigation: [
    { label: "Inicio", href: "/#inicio" },
    { label: "Experiencias", href: "/#experiencias" },
    { label: "Nosotros", href: "/#nosotros" },
    { label: "Galería", href: "/#galeria" },
    { label: "Contacto", href: inquiryUrl },
  ],
  origin: process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined,
};
