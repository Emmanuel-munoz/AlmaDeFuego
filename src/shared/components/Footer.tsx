import Link from "next/link";
import { Brand } from "./Brand";
import { ContactLinks } from "./ContactLinks";
import { site } from "@/config/site";
export function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{site.slogan}</p>
            <ContactLinks />
          </div>
          <nav aria-label="Pie de página">
            {site.navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target={link.href.startsWith("https://") ? "_blank" : undefined}
                rel={link.href.startsWith("https://") ? "noopener noreferrer" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-end">
          © {new Date().getFullYear()} Alma de Fuego. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
