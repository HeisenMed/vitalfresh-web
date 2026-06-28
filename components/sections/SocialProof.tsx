import { Reveal } from "@/components/ui/Reveal";

const STATS = [
  { value: "50.000+", label: "Clientes activos" },
  { value: "30+", label: "Fórmulas limpias" },
  { value: "4.8", label: "Rating promedio" },
  { value: "8", label: "Países de envío" },
];

const TESTIMONIALS = [
  {
    quote:
      "Llevo 6 meses con el multivitamínico y por fin siento energía estable todo el día. Se nota la diferencia.",
    name: "Daniela R.",
    detail: "Bogotá · Multivitamínico Diario",
  },
  {
    quote:
      "El magnesio de noche me cambió el sueño. Me duermo más rápido y amanezco descansada de verdad.",
    name: "Andrés M.",
    detail: "Medellín · Magnesio + Melatonina",
  },
  {
    quote:
      "Probé varias proteínas vegetales y esta es la única que no me cae pesada. Sabor real, sin químicos raros.",
    name: "Valentina G.",
    detail: "Cali · Proteína Vegetal",
  },
];

export function SocialProof() {
  return (
    <section className="bg-vf-green py-16 text-vf-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Contadores */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-8 border-b border-vf-white/15 pb-12 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="font-display text-4xl font-extrabold sm:text-5xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 font-mono text-xs uppercase tracking-wider text-vf-lime">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Testimonios */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-[6px_22px_6px_22px] bg-vf-white/5 p-6 ring-1 ring-vf-white/10 backdrop-blur-sm">
                <div className="mb-3 font-mono text-sm text-vf-warm" aria-label="5 de 5 estrellas">
                  ★★★★★
                </div>
                <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-vf-white/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-vf-white/15 pt-3">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-wide text-vf-lime">
                    {t.detail}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
