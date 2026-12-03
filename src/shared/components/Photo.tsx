import Image from "next/image";
export function Photo({
  photo,
  sizes = "(max-width: 767px) 92vw, 48vw",
}: {
  photo: { src: string; alt: string };
  sizes?: string;
}) {
  return <Image fill src={photo.src} alt={photo.alt} sizes={sizes} className="object-cover" />;
}
