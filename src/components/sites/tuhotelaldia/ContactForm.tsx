"use client";

import { useState } from "react";
import Link from "next/link";
import { WhatsappIcon } from "./SocialIcons";

/** WhatsApp number that receives the contact form (international format, digits only). */
export const CONTACT_WHATSAPP = "34630046240";

const field =
  "w-full border border-[#ddd] bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-[#aaa] focus:border-brand";

/**
 * The site is static (no mail backend). Submitting validates the form and opens
 * WhatsApp with the enquiry pre-written to CONTACT_WHATSAPP; the visitor taps send.
 */
export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (!get("nombre") || !get("email") || !get("mensaje")) {
      setError("Por favor, completa los campos requeridos");
      return;
    }
    if (get("captcha") !== "a") {
      setError("Respuesta incorrecta a la pregunta de seguridad.");
      return;
    }
    if (!data.get("privacidad")) {
      setError("Debes aceptar la Política de cookies y la Política de Privacidad.");
      return;
    }
    setError(null);

    const text = [
      "*Nueva consulta desde tuhotelaldia.com*",
      "",
      `*Nombre:* ${`${get("nombre")} ${get("apellidos")}`.trim()}`,
      `*Email:* ${get("email")}`,
      ...(get("telefono") ? [`*Teléfono:* ${get("telefono")}`] : []),
      `*Asunto:* ${get("asunto") || "Consulta desde la web"}`,
      "",
      get("mensaje"),
    ].join("\n");
    const url = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(text)}`;
    // "noopener" in window.open() makes it return null even on success, so cut the opener by hand.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked: continue in this tab
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Nombre</span>
          <input name="nombre" required placeholder="Nombre *" className={field} autoComplete="given-name" />
        </label>
        <label className="block">
          <span className="sr-only">Apellidos</span>
          <input name="apellidos" placeholder="Apellidos" className={field} autoComplete="family-name" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" required placeholder="Email *" className={field} autoComplete="email" />
        </label>
        <label className="block">
          <span className="sr-only">Teléfono</span>
          <input name="telefono" type="tel" placeholder="Teléfono" className={field} autoComplete="tel" />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Asunto</span>
        <input name="asunto" placeholder="Asunto" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Mensaje</span>
        <textarea name="mensaje" required rows={7} placeholder="Mensaje *" className={field} />
      </label>
      <label className="block">
        <span className="mb-2 block text-[15px] text-ink">¿Primera letra del abecedario en minúscula?</span>
        <input name="captcha" required className={`${field} sm:max-w-[200px]`} autoComplete="off" />
      </label>
      <label className="flex items-start gap-3 text-[14px] leading-[1.6]">
        <input name="privacidad" type="checkbox" required className="mt-1 size-4 accent-brand" />
        <span>
          Estoy de acuerdo con la{" "}
          <Link href="/cookies" className="text-brand underline">
            Política de cookies
          </Link>{" "}
          y la{" "}
          <Link href="/politica-de-privacidad" className="text-brand underline">
            Política de Privacidad
          </Link>{" "}
          y declaro que he leído el{" "}
          <Link href="/aviso-legal" className="text-brand underline">
            Aviso Legal
          </Link>
          .
        </span>
      </label>
      {error && (
        <p role="alert" className="text-[14px] font-medium text-brand">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="inline-flex items-center gap-2.5 border-2 border-brand bg-brand px-8 py-3 font-heading text-[14px] font-bold uppercase tracking-[1px] text-white transition-colors hover:bg-brand-dark"
      >
        <WhatsappIcon className="size-5" />
        Enviar por WhatsApp
      </button>
      <p className="text-[13px] leading-[1.6]">
        Se abrirá WhatsApp con tu mensaje ya escrito. Solo tienes que pulsar enviar.
      </p>
      {sent && (
        <p role="status" className="text-[14px] font-medium text-ink">
          ¿No se ha abierto WhatsApp?{" "}
          <a href={`https://wa.me/${CONTACT_WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="text-brand underline">
            Escríbenos aquí
          </a>{" "}
          o llámanos al 0034 922 714 386.
        </p>
      )}
    </form>
  );
}
