"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { Brand } from "./Brand";
import { site } from "@/config/site";
export function Header() {
  const path = usePathname();
  const [opened, setOpened] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("/#inicio");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 32);
      if (path !== "/") return;
      const sections = site.navigation.filter((item) => item.href.startsWith("/#"));
      const current = sections
        .filter((item) => {
          const section = document.getElementById(item.href.split("#")[1]);
          return section && section.getBoundingClientRect().top <= window.innerHeight * 0.45;
        })
        .sort(
          (a, b) =>
            (document.querySelector(b.href.slice(1))?.getBoundingClientRect().top ?? 0) -
            (document.querySelector(a.href.slice(1))?.getBoundingClientRect().top ?? 0),
        )[0];
      setActive(current?.href ?? "/#inicio");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  const current = path === "/" ? active : path;
  return (
    <header className={`masthead ${scrolled || opened || path !== "/" ? "solid" : ""}`}>
      <div className="shell nav-inner">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={opened ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={opened}
          aria-controls="navigation"
          onClick={() => setOpened(!opened)}
        >
          {opened ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Principal"
          className={opened ? "nav-links open" : "nav-links"}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget) &&
              event.relatedTarget !== toggle.current
            )
              setOpened(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpened(false);
              toggle.current?.focus();
            }
          }}
        >
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={item.href.startsWith("https://") ? "_blank" : undefined}
              rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}
              aria-current={current === item.href ? "location" : undefined}
              onClick={() => setOpened(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link className="nav-quote" href="/contacto" onClick={() => setOpened(false)}>
            <CalendarDays size={15} /> Cotiza tu evento
          </Link>
        </nav>
      </div>
    </header>
  );
}
