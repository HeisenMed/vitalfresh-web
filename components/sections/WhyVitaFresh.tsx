import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    title: "Ingredientes que se leen",
    body: "Etiquetas cortas y honestas. Si no puedes pronunciarlo, no va en la fórmula.",
    icon: "leaf",
  },
  {
    title: "Análisis de laboratorio",
    body: "Cada lote pasa por pruebas de terceros para pureza y potencia. Sin excepciones.",
    icon: "shield",
  },
  {
    title: "Envío 24–48h",
    body: "Despacho desde Colombia con seguimiento. Gratis desde $150.000.",
    icon: "truck",
  },
  {
    title: "Garantía de 30 días",
    body: "Si tu cuerpo no lo siente, te devolvemos el dinero. Sin letra pequeña.",
    icon: "badge",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  leaf: <path d="M11 20A7 7 0 0 1 4 13c0-5 5-9 16-9 0 11-4 16-9 16zM4 20c1-4 4-7 8-9" strokeLinecap="round" strokeLinejoin="round" />,
  shield: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />,
  truck: <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7zM7 18.5A1.5 1.5 0 1 0 7 15.5a1.5 1.5 0 0 0 0 3zM18 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" strokeLinecap="round" strokeLinejoin="round" />,
  badge: <path d="M12 3l2.5 1.8 3-.3 1 2.9 2.4 1.9-1.1 2.8L21 15l-2.2 2.2.1 3-3 .6L14 23l-2-1.7L10 23l-1.9-2.2-3-.6.1-3L3 15l1.3-2.9-1.1-2.8L5.6 7.4l1-2.9 3 .3L12 3zM9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />,
};

export function WhyVitaFresh() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <SectionHeading
        eyebrow="Por qué VitaFresh"
        title="Suplementos en los que sí puedes confiar"
        align="center"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.06}>
            <div className="flex h-full flex-col rounded-[8px_24px_8px_24px] border border-vf-dark/10 bg-vf-white p-6 transition-shadow hover:shadow-card">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-[6px_16px_6px_16px] bg-vf-light text-vf-green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  {ICONS[pillar.icon]}
                </svg>
              </span>
              <h3 className="font-display text-lg font-bold text-vf-dark">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-vf-dark/70">{pillar.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
