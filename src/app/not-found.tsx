import Link from "next/link";
export default function NotFound() {
  return (
    <main className="shell section-space">
      <h1>Página no encontrada</h1>
      <Link className="button filled" href="/">
        Volver al inicio
      </Link>
    </main>
  );
}
