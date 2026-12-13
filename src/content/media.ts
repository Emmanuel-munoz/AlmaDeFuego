type Photo = { type: "image"; src: string; mobileSrc?: string; alt: string; caption: string };
type Video = { type: "video"; src: string; poster: string; alt: string; caption: string };
export type GalleryItem = Photo | Video;

function photo(file: string, caption: string, alt: string): Photo {
  return { type: "image", src: "/images/" + file + ".webp", caption, alt };
}
function clip(file: string, caption: string, alt: string): Video {
  return {
    type: "video",
    src: "/videos/" + file + ".mp4",
    poster: "/images/" + file + ".webp",
    caption,
    alt,
  };
}
export const photos = {
  founderServing: photo(
    "juan-presenta-la-bandeja",
    "Juan presenta los bocados",
    "Juan, con gorra y delantal de Alma de Fuego, presenta una bandeja de bocados ensartados",
  ),
  founderPortrait: photo(
    "juan-junto-al-barril",
    "Juan junto al barril",
    "Juan sostiene una bandeja de bocados junto al barril durante el servicio",
  ),
  slicedCut: photo(
    "corte-recien-tajado",
    "El corte recién tajado",
    "Tajadas de carne sobre la tabla, con el centro rosado y la corteza dorada",
  ),
  porkBelly: photo(
    "tabla-de-chicharrones",
    "Chicharrones para compartir",
    "Chicharrones porcionados sobre una tabla de madera",
  ),
  barrel: photo(
    "cortes-en-barril",
    "Dentro del barril",
    "Cortes de carne suspendidos alrededor de las brasas en el barril abierto",
  ),
  team: photo(
    "equipo-en-servicio",
    "El equipo en acción",
    "Integrantes del equipo con delantales reunidos junto a la tabla de corte",
  ),
  gathering: photo(
    "encuentro-en-el-evento",
    "Un encuentro en el evento",
    "Dos personas posan juntas al aire libre durante un evento",
  ),
  grill: photo("cocina-en-vivo", "Cocina en vivo", "Carne sobre la parrilla encendida"),
  tray: photo(
    "servicio-en-bandeja",
    "El servicio a la mesa",
    "Un integrante del equipo sostiene una bandeja de bocados al aire libre",
  ),
  bread: photo(
    "choripanes",
    "Choripanes para compartir",
    "Choripanes individuales servidos sobre una tabla",
  ),
  cups: photo(
    "copas-de-entrada",
    "Entradas en copa",
    "Pequeñas copas con una preparación de la casa",
  ),
};
const cuts = clip(
  "cortes-a-la-brasa",
  "Cortes sobre las brasas",
  "Los cortes se doran sobre una parrilla de carbón",
);
export const cookingScenes = [
  clip(
    "chorizos-al-fuego",
    "Chorizos al fuego",
    "La cámara se acerca a los chorizos que se doran sobre el fuego.",
  ),
  clip(
    "textura-del-corte",
    "El corte por dentro",
    "Un primer plano recorre las tajadas y muestra el contraste entre el centro y la corteza.",
  ),
  clip(
    "salsa-sobre-la-tabla",
    "El último toque",
    "Una mano vierte salsa sobre los bocados de carne dispuestos en una tabla redonda.",
  ),
];
export const gallery: GalleryItem[] = [
  photos.bread,
  photos.tray,
  photos.founderServing,
  photos.porkBelly,
  cuts,
  photos.barrel,
  cookingScenes[0],
  clip("punto-del-corte", "El punto del corte", "Una pieza de carne se trincha junto a las brasas"),
  photos.team,
  photos.founderPortrait,
  clip("copas-de-entrada", "Entradas en copa", "Presentación de las copas antes del servicio"),
  clip("hamburguesas-al-fuego", "Hamburguesas al fuego", "Hamburguesas cocinándose al aire libre"),
  photos.gathering,
  photos.slicedCut,
  cookingScenes[1],
  clip(
    "parrilla-al-aire-libre",
    "Parrilla al aire libre",
    "Un corte sobre la rejilla de una parrilla",
  ),
  clip(
    "bocados-y-parrilla",
    "Bocados y parrilla",
    "Una secuencia de bocados y carnes para compartir",
  ),
  cookingScenes[2],
];
