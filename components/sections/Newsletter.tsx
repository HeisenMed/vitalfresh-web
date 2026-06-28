"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    // TODO: conectar a proveedor de email (Klaviyo/Mailchimp) o endpoint propio.
    setStatus("ok");
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <div className="relative overflow-hidden rounded-[12px_44px_12px_44px] bg-vf-dark px-6 py-12 text-vf-white sm:px-12 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-vf-green/40 blur-3xl"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-vf-lime">
              <span className="h-px w-6 bg-vf-lime" />
              Club VitaFresh
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              10% en tu primera compra
            </h2>
            <p className="mt-3 max-w-md text-vf-white/70">
              Únete y recibe el cupón, además de guías de bienestar y acceso
              anticipado a lanzamientos. Sin spam, solo lo bueno.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Tu correo electrónico
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                aria-invalid={status === "error"}
                aria-describedby="newsletter-msg"
                className="flex-1 rounded-full bg-vf-white/10 px-5 py-3.5 text-sm text-vf-white placeholder:text-vf-white/40 ring-1 ring-vf-white/20 focus:ring-vf-lime"
              />
              <button
                type="submit"
                className="rounded-full bg-vf-warm px-6 py-3.5 text-sm font-bold text-vf-dark transition-transform hover:scale-[1.02] active:scale-100"
              >
                Quiero mi 10%
              </button>
            </div>
            <p
              id="newsletter-msg"
              aria-live="polite"
              className={`mt-2 px-1 text-xs ${
                status === "error"
                  ? "text-vf-warm"
                  : status === "ok"
                    ? "text-vf-lime"
                    : "text-vf-white/40"
              }`}
            >
              {status === "error"
                ? "Ingresa un correo válido."
                : status === "ok"
                  ? "¡Listo! Revisa tu correo para el cupón."
                  : "Al suscribirte aceptas recibir correos de VitaFresh."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
