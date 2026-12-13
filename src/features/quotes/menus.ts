export type TastingMenu = {
  id: string;
  name: string;
  description: string;
  pricePerGuest: number;
  courses: string[];
};

// Propuestas editoriales y tarifas ilustrativas en pesos colombianos.
export const menus: TastingMenu[] = [
  {
    id: "patio",
    name: "Patio de brasas",
    description: "El crujido del chicharrón y el dulzor del plátano maduro.",
    pricePerGuest: 65000,
    courses: [
      "Arepita de chócolo con quesito y hogao de tomates asados",
      "Chorizo dorado con cebolla encurtida en limón",
      "Chicharrón de barril con ají de lulo",
      "Punta de anca con papa criolla y mantequilla de cilantro",
      "Plátano maduro al rescoldo con bocadillo fundido",
    ],
  },
  {
    id: "huerta",
    name: "La huerta al carbón",
    description: "Maíz tierno, hongos y hortalizas que toman sabor en la parrilla.",
    pricePerGuest: 72000,
    courses: [
      "Patacón pequeño con aguacate y ají dulce",
      "Mazorca tierna con mantequilla de limón y queso costeño",
      "Tomates al rescoldo sobre crema de fríjol blanco",
      "Brocheta de orellanas con glaseado de tamarindo",
      "Calabaza asada con arroz de coco y semillas tostadas",
      "Piña a la brasa con panela y hierbabuena",
    ],
  },
  {
    id: "barril",
    name: "El ritual del barril",
    description: "Cocciones lentas, cortezas doradas y un respiro cítrico entre cortes.",
    pricePerGuest: 89000,
    courses: [
      "Tostada de yuca con suero y cebollín quemado",
      "Choripán de dos bocados con chimichurri de cilantro",
      "Chicharrón crocante con miel de ají",
      "Granizado de lulo y limón para refrescar el paladar",
      "Cerdo al barril con glaseado de guayaba agria",
      "Entraña con ajo asado y papas aplastadas al carbón",
      "Cuajada tibia con melao de panela y naranja",
    ],
  },
  {
    id: "sobremesa",
    name: "Fuego de sobremesa",
    description: "De un bocado de trucha ahumada al cacao con sal de café.",
    pricePerGuest: 108000,
    courses: [
      "Arepa delgada de maíz amarillo con trucha ahumada y limón",
      "Palmito a la parrilla con vinagreta de maracuyá",
      "Bocado de panceta con reducción de café y panela",
      "Batata al rescoldo con mantequilla de ají dulce",
      "Sorbete de piña asada y albahaca",
      "Lomo de cerdo con salsa de mora y pimienta",
      "Bife a la brasa con puré de arracacha y jugo de asado",
      "Chocolate oscuro con crema de vainilla y sal de café",
    ],
  },
];
const pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0, useGrouping: "always" });
export function formatCop(value: number) {
  return "$" + pesos.format(value) + " COP";
}
export function estimateMenu(menu: TastingMenu, input: string) {
  if (!/^\d+$/.test(input)) return null;
  const guests = Number(input);
  const total = guests * menu.pricePerGuest;
  if (guests < 1 || !Number.isSafeInteger(total)) return null;
  return { guests, total };
}
export function menuInquiry(
  menu: TastingMenu,
  estimate: { guests: number; total: number },
  preference?: string,
) {
  return [
    "¡Hola, Juan! 🔥 Ya imaginé mi mesa alrededor de sus brasas. Quisiera confirmar esta propuesta para mi evento:",
    `Menú: ${menu.name} · ${menu.courses.length} momentos`,
    ...menu.courses.map((course, i) => `${i + 1}. ${course}`),
    `Asistentes: ${estimate.guests}`,
    preference && `Preferencia: ${preference}`,
    `Valor ilustrativo por persona: ${formatCop(menu.pricePerGuest)}`,
    `Total estimado: ${formatCop(estimate.total)}`,
    "¿Me confirman las preparaciones, la disponibilidad y el precio final?",
  ]
    .filter(Boolean)
    .join("\n");
}
