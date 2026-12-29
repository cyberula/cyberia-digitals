"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import type { SiteStrings } from "@/content/site";
import { CONTACT } from "@/content/site";

type ContactFormProps = {
  locale: Locale;
  t: SiteStrings["contact"];
  services: { slug: string; name: string }[];
};

export function ContactForm({ locale, t, services }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");
    const service = String(data.get("service") ?? "");
    const message = String(data.get("message") ?? "");

    const text = [
      `*Nuevo mensaje desde la web* (${locale.toUpperCase()})`,
      `*Nombre:* ${name}`,
      `*Email:* ${email}`,
      company ? `*Empresa:* ${company}` : "",
      service ? `*Servicio:* ${service}` : "",
      `*Mensaje:* ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `${CONTACT.whatsappUrl}&text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSending(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-cyberia-orange/30 bg-black/35 p-8 text-center">
        <p className="font-neuropol text-lg text-cyberia-orange mb-3">
          {t.formSuccess}
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="font-sans text-base text-cyberia-offwhite/80 underline hover:text-cyberia-orange"
        >
          {locale === "es" ? "Enviar otro mensaje" : "Send another message"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block font-roboto-mono text-xs text-cyberia-offwhite/80 mb-1"
          >
            {t.formName}
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            className="w-full bg-black border border-cyberia-orange/30 px-3 py-2.5 font-sans text-base text-cyberia-orange placeholder:text-cyberia-offwhite/50 focus:outline-none focus:border-cyberia-orange"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block font-roboto-mono text-xs text-cyberia-offwhite/80 mb-1"
          >
            {t.formEmail}
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            className="w-full bg-black border border-cyberia-orange/30 px-3 py-2.5 font-sans text-base text-cyberia-orange placeholder:text-cyberia-offwhite/50 focus:outline-none focus:border-cyberia-orange"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="company"
          className="block font-roboto-mono text-xs text-cyberia-offwhite/80 mb-1"
        >
          {t.formCompany}
        </label>
        <input
          id="company"
          name="company"
          type="text"
          className="w-full bg-black border border-cyberia-orange/30 px-3 py-2.5 font-sans text-base text-cyberia-orange placeholder:text-cyberia-offwhite/50 focus:outline-none focus:border-cyberia-orange"
        />
      </div>

      <div>
        <label
          htmlFor="service"
          className="block font-roboto-mono text-xs text-cyberia-offwhite/80 mb-1"
        >
          {t.formService}
        </label>
        <select
          id="service"
          name="service"
          className="w-full bg-black border border-cyberia-orange/30 px-3 py-2.5 font-sans text-base text-cyberia-orange focus:outline-none focus:border-cyberia-orange"
        >
          <option value="">{t.formServicePlaceholder}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-roboto-mono text-xs text-cyberia-offwhite/80 mb-1"
        >
          {t.formMessage}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-black border border-cyberia-orange/30 px-3 py-2.5 font-sans text-base text-cyberia-orange placeholder:text-cyberia-offwhite/50 focus:outline-none focus:border-cyberia-orange resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full bg-cyberia-orange text-black px-6 py-3 font-neuropol text-sm md:text-base hover:bg-black hover:text-cyberia-orange border border-transparent hover:border-cyberia-orange transition-colors disabled:opacity-60"
      >
        {t.formSubmit}
      </button>
    </form>
  );
}
