"use client";
import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { whatsappNumber, whatsappUrl } from "@/config/contact";
import { menus, estimateMenu, formatCop, menuInquiry } from "./menus";

export function MenuEstimator({ preference }: { preference?: string }) {
  const [menuId, setMenuId] = useState(menus[0].id);
  const [quantity, setQuantity] = useState("10");
  const menu = menus.find((item) => item.id === menuId) ?? menus[0];
  const estimate = estimateMenu(menu, quantity);
  const link = estimate && whatsappUrl(whatsappNumber, menuInquiry(menu, estimate, preference));
  return (
    <>
      <fieldset className="menu-options">
        <legend>Elige tu menú</legend>
        {menus.map((item) => (
          <label key={item.id} className="menu-option">
            <input
              type="radio"
              name="menu"
              value={item.id}
              checked={item.id === menuId}
              onChange={() => setMenuId(item.id)}
            />
            <span className="menu-option-name">{item.name}</span>
            <span>{item.courses.length} momentos</span>
            <strong>{formatCop(item.pricePerGuest)} / persona</strong>
          </label>
        ))}
      </fieldset>
      <div className="menu-detail">
        <section aria-label="Momentos del menú">
          <h2>{menu.name}</h2>
          <p>{menu.description}</p>
          <ol>
            {menu.courses.map((course, i) => (
              <li key={course}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  {(i === 0 || i === menu.courses.length - 1) && (
                    <small>{i === 0 ? "Entrada" : "Postre"}</small>
                  )}
                  {course}
                </div>
              </li>
            ))}
          </ol>
        </section>
        <aside className="menu-estimate">
          <h2>Tu estimación</h2>
          {preference && <p>{preference}</p>}
          <label htmlFor="guest-count">Número de asistentes</label>
          <div className="guest-stepper">
            <button
              type="button"
              aria-label="Quitar un asistente"
              disabled={!estimate || estimate.guests <= 1}
              onClick={() => setQuantity(String(Number(quantity) - 1))}
            >
              <Minus size={18} />
            </button>
            <input
              id="guest-count"
              type="text"
              inputMode="numeric"
              value={quantity}
              aria-invalid={!estimate}
              aria-describedby={!estimate ? "guest-error" : undefined}
              onChange={(e) => setQuantity(e.target.value)}
            />
            <button
              type="button"
              aria-label="Añadir un asistente"
              disabled={!!estimate && !estimateMenu(menu, String(estimate.guests + 1))}
              onClick={() => setQuantity(String((estimate?.guests ?? 0) + 1))}
            >
              <Plus size={18} />
            </button>
          </div>
          {!estimate && (
            <p id="guest-error" role="status">
              Escribe una cantidad entera de asistentes a partir de 1 que permita calcular el total.
            </p>
          )}
          <div className="menu-total" aria-live="polite">
            <span>Total estimado</span>
            <strong>{estimate ? formatCop(estimate.total) : "—"}</strong>
            {estimate && (
              <small>
                {estimate.guests} × {formatCop(menu.pricePerGuest)} por persona
              </small>
            )}
          </div>
          <p>Los platos y precios son de ejemplo. Juan confirmará la propuesta final contigo.</p>
          {link ? (
            <a className="button filled" href={link} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              Consultar por WhatsApp
            </a>
          ) : (
            <button className="button filled" disabled>
              Consultar por WhatsApp
            </button>
          )}
        </aside>
      </div>
    </>
  );
}
