import { z } from "zod";
export const preferences = [
  { value: "personalizar", label: "Quiero personalizar las preparaciones" },
  { value: "sorpresa", label: "Prefiero dejarme sorprender" },
  { value: "indefinida", label: "Todavía no lo tengo definido" },
] as const;
export function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function quoteSchema(today = localDate()) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, "Escribe tu nombre completo.")
      .max(100, "Utiliza hasta 100 caracteres."),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d ()-]+$/, "Escribe un número de contacto válido.")
      .refine(
        (value) => /^\d{7,15}$/.test(value.replace(/\D/g, "")),
        "Incluye entre 7 y 15 dígitos.",
      ),
    email: z.union([z.literal(""), z.email("Revisa el formato de tu correo.").max(254)]),
    event: z.string().trim().min(1, "Selecciona el tipo de evento.").max(120),
    date: z.iso
      .date("Selecciona una fecha válida.")
      .refine((value) => value >= today, "Elige hoy o una fecha futura."),
    location: z
      .string()
      .trim()
      .min(2, "Indica el lugar o municipio.")
      .max(160, "Utiliza hasta 160 caracteres."),
    guests: z
      .string()
      .regex(/^[1-9]\d*$/, "Indica una cantidad entera mayor que cero.")
      .refine((value) => Number.isSafeInteger(Number(value)), "Revisa la cantidad ingresada."),
    preference: z.enum(
      preferences.map((item) => item.value),
      { error: "Selecciona una preferencia." },
    ),
    comments: z.string().trim().max(1200, "Utiliza hasta 1200 caracteres."),
  });
}
export type Quote = z.infer<ReturnType<typeof quoteSchema>>;
export function formatQuote(data: Quote) {
  const [year, month, day] = data.date.split("-");
  return [
    "¡Hola, Alma de Fuego! 🔥 Quiero celebrar alrededor de sus brasas. ¿Me ayudan a cotizar una experiencia para mi evento? Les comparto los detalles.",
    "",
    `Nombre: ${data.name}`,
    `Contacto: ${data.phone}`,
    data.email && `Correo: ${data.email}`,
    `Evento: ${data.event}`,
    `Fecha estimada: ${day}/${month}/${year}`,
    `Lugar: ${data.location}`,
    `Invitados aproximados: ${data.guests}`,
    `Preferencia: ${preferences.find((p) => p.value === data.preference)?.label}`,
    data.comments && `Comentarios: ${data.comments}`,
  ]
    .filter((line, i) => i === 1 || line)
    .join("\n");
}
