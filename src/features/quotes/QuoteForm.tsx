"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays, Copy, MessageCircle } from "lucide-react";
import { whatsappNumber, whatsappUrl } from "@/config/contact";
import { occasions } from "@/features/experiences/content";
import { formatQuote, localDate, preferences, quoteSchema, type Quote } from "./quote";
type FieldKey = keyof Quote;
type Errors = Partial<Record<FieldKey, string>>;
function Field({
  name,
  label,
  error,
  children,
  wide = false,
}: {
  name: FieldKey;
  label: string;
  error?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "field wide" : "field"}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error && (
        <span className="error" id={name + "-error"}>
          {error}
        </span>
      )}
    </div>
  );
}
export function QuoteForm({ initialPreference }: { initialPreference: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const result = useRef<HTMLElement>(null);
  const field = (name: FieldKey) => ({
    name,
    id: name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? name + "-error" : undefined,
  });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = quoteSchema().safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldKey;
        next[key] ??= issue.message;
      }
      setErrors(next);
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement)?.focus();
      return;
    }
    setErrors({});
    setCopyStatus("");
    setMessage(formatQuote(parsed.data));
    requestAnimationFrame(() => result.current?.focus());
  }
  const link = whatsappUrl(whatsappNumber, message);
  return (
    <>
      <noscript>
        <p>Activa JavaScript para preparar la solicitud en tu navegador.</p>
        <style>{".quote-form { display: none; }"}</style>
      </noscript>
      <form
        method="dialog"
        className="quote-form"
        onSubmit={submit}
        noValidate
        onChange={() => {
          setMessage("");
          setCopyStatus("");
        }}
      >
        <Field name="name" label="Nombre completo" error={errors.name}>
          <input {...field("name")} autoComplete="name" maxLength={100} required />
        </Field>
        <Field name="phone" label="Número de contacto" error={errors.phone}>
          <input {...field("phone")} type="tel" autoComplete="tel" required />
        </Field>
        <Field name="email" label="Correo electrónico (opcional)" error={errors.email}>
          <input {...field("email")} type="email" autoComplete="email" maxLength={254} />
        </Field>
        <Field name="event" label="Tipo de evento" error={errors.event}>
          <select {...field("event")} defaultValue="" required>
            <option value="" disabled>
              Elige una ocasión
            </option>
            {[...occasions, "Otra ocasión"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field name="date" label="Fecha estimada" error={errors.date}>
          <input {...field("date")} type="date" min={localDate()} required />
        </Field>
        <Field name="location" label="Ubicación o municipio" error={errors.location}>
          <input {...field("location")} maxLength={160} required />
        </Field>
        <Field name="guests" label="Cantidad aproximada de invitados" error={errors.guests}>
          <input {...field("guests")} type="number" min={1} step={1} inputMode="numeric" required />
        </Field>
        <Field name="preference" label="Preferencia de experiencia" error={errors.preference}>
          <select {...field("preference")} defaultValue={initialPreference} required>
            {preferences.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          name="comments"
          label="Comentarios adicionales (opcional)"
          error={errors.comments}
          wide
        >
          <textarea {...field("comments")} rows={3} maxLength={1200} />
        </Field>
        <div className="wide">
          <button type="submit" className="button filled">
            <CalendarDays size={17} />
            Preparar mi solicitud
          </button>
        </div>
      </form>
      {message && (
        <section className="quote-result" tabIndex={-1} ref={result} aria-labelledby="result-title">
          <h2 id="result-title">Tu solicitud está preparada.</h2>
          <p>
            {link
              ? "Revisa el resumen. Puedes continuar a WhatsApp y decidir allí si lo envías."
              : "Puedes copiar el resumen. El canal oficial de envío está pendiente de confirmación."}
          </p>
          <pre>{message}</pre>
          <div className="result-actions">
            <button
              className="button outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopyStatus("Resumen copiado.");
                } catch {
                  setCopyStatus("Selecciona el texto del resumen y cópialo manualmente.");
                }
              }}
            >
              <Copy size={16} />
              Copiar resumen
            </button>
            {link && (
              <a className="button filled" href={link} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} />
                Continuar a WhatsApp
              </a>
            )}
          </div>
          <p role="status">{copyStatus}</p>
        </section>
      )}
    </>
  );
}
