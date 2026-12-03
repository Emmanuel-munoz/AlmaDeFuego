import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
    </>
  );
}
