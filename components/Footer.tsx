import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Tienda",
    links: [
      { href: "/productos", label: "Todos los productos" },
      { href: "/productos?coleccion=vitaminas", label: "Vitaminas" },
      { href: "/productos?coleccion=proteina", label: "Proteína" },
      { href: "/productos?coleccion=sueno", label: "Sueño & Calma" },
      { href: "/productos?coleccion=inmunidad", label: "Inmunidad" },
    ],
  },
  {
    title: "Compañía",
    links: [
      { href: "/nosotros", label: "Sobre VitaFresh" },
      { href: "/ingredientes", label: "Nuestros ingredientes" },
      { href: "/blog", label: "Diario de bienestar" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { href: "/envios", label: "Envíos y entregas" },
      { href: "/devoluciones", label: "Devoluciones" },
      { href: "/faq", label: "Preguntas frecuentes" },
      { href: "/terminos", label: "Términos y privacidad" },
    ],
  },
];

const SOCIALS = [
  { href: "https://instagram.com", label: "Instagram", icon: "IG" },
  { href: "https://tiktok.com", label: "TikTok", icon: "TT" },
  { href: "https://wa.me/", label: "WhatsApp", icon: "WA" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-vf-dark/10 bg-vf-light">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Image
              src="/logo.png"
              alt="VitaFresh"
              width={1194}
              height={571}
              className="h-auto w-28 sm:w-32"
            />
            <p className="mt-4 max-w-xs text-sm text-vf-dark/70">
              Suplementos dietarios y vitamínicos con ingredientes limpios.
              Formulados para que tu cuerpo los reconozca.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-vf-green/30 font-mono text-[0.6rem] font-bold text-vf-green transition-colors hover:bg-vf-green hover:text-vf-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-vf-green">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-vf-dark/70 transition-colors hover:text-vf-green"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Disclaimer regulatorio suplementos */}
        <div className="mt-12 border-t border-vf-dark/10 pt-6">
          <p className="font-mono text-[0.65rem] leading-relaxed text-vf-dark/50">
            Estas declaraciones no han sido evaluadas por el INVIMA ni la FDA.
            Este producto no pretende diagnosticar, tratar, curar ni prevenir
            ninguna enfermedad. Los suplementos dietarios no sustituyen una
            alimentación equilibrada. Consulta a tu médico antes de iniciar
            cualquier suplementación, especialmente durante el embarazo, la
            lactancia o si tomas medicamentos.
          </p>
          <div className="mt-5 flex flex-col items-start justify-between gap-2 text-xs text-vf-dark/50 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} VitaFresh. Todos los derechos reservados.</span>
            <span className="font-mono uppercase tracking-wider">Hecho en Colombia 🇨🇴</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
