"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1100&q=80";

const FACTS = [
  ["Ingredientes limpios", "100%"],
  ["Sin rellenos ni azúcar", "✓"],
  ["Análisis de laboratorio", "✓"],
  ["Garantía de devolución", "30 días"],
];

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.05 },
    },
  };
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative overflow-hidden bg-vf-white">
      {/* Mancha orgánica de fondo, lado izquierdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 h-[480px] w-[480px] rounded-full bg-vf-light blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-6 lg:py-20">
        {/* Columna texto */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-vf-green"
          >
            <span className="h-px w-8 bg-vf-lime" />
            Suplementos · Colombia
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance text-5xl leading-[0.98] text-vf-dark sm:text-6xl lg:text-7xl"
          >
            Tu cuerpo merece
            <br />
            lo mejor.{" "}
            <span className="relative inline-block text-vf-green">
              Punto.
              <svg
                className="absolute -bottom-2 left-0 w-full text-vf-lime"
                height="10"
                viewBox="0 0 200 10"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 7c40-5 158-5 196 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-md text-lg text-vf-dark/70"
          >
            Vitaminas y suplementos formulados con ingredientes que tu cuerpo
            reconoce. Sin rellenos, sin promesas vacías.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/productos"
              className="rounded-full bg-vf-green px-7 py-3.5 text-sm font-semibold text-vf-white shadow-card transition-all hover:bg-vf-green-700 hover:shadow-lift"
            >
              Explorar productos
            </Link>
            <Link
              href="/ingredientes"
              className="rounded-full px-6 py-3.5 text-sm font-semibold text-vf-dark underline-offset-4 hover:underline"
            >
              Ver nuestros ingredientes
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-vf-dark/60"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-vf-warm">★★★★★</span> 4.8/5
            </span>
            <span className="h-3 w-px bg-vf-dark/15" />
            <span>+50.000 clientes</span>
            <span className="h-3 w-px bg-vf-dark/15" />
            <span>Envío 24–48h</span>
          </motion.div>
        </motion.div>

        {/* Columna imagen + panel firma */}
        <motion.div
          className="relative"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[12px_56px_12px_56px] bg-vf-light">
            <Image
              src={HERO_IMAGE}
              alt="Persona activa con un estilo de vida saludable"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          {/* Panel SUPPLEMENT FACTS — elemento firma */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="vf-facts absolute -bottom-5 -left-4 w-56 rounded-none p-4 shadow-lift sm:-left-8"
          >
            <p className="text-center text-[0.8rem] font-bold tracking-tight text-vf-dark">
              Supplement Facts
            </p>
            <div className="vf-rule my-1.5 border-b-[3px]" />
            <p className="mb-1 text-[0.6rem] text-vf-dark/70">Porción: 1 cuerpo, todos los días</p>
            <div className="vf-rule mb-2" />
            <ul className="space-y-1.5">
              {FACTS.map(([label, value]) => (
                <li key={label} className="flex items-center justify-between gap-2 border-b border-vf-dark/15 pb-1.5 text-[0.62rem]">
                  <span className="text-vf-dark/80">{label}</span>
                  <span className="font-bold text-vf-green">{value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.55rem] leading-tight text-vf-dark/50">
              * % del valor diario que de verdad mereces.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
