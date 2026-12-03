import Image from "next/image";
import Link from "next/link";
export function Brand() {
  return (
    <Link className="brand" href="/#inicio" aria-label="Alma de Fuego, inicio">
      <Image src="/brand/monograma-af.svg" alt="" width={51} height={51} />
      <span>ALMA DE FUEGO</span>
    </Link>
  );
}
