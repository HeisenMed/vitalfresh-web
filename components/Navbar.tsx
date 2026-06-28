"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";

const NAV_LINKS = [
  { href: "/productos", label: "Productos" },
  { href: "/productos?coleccion=vitaminas", label: "Vitaminas" },
  { href: "/productos?coleccion=proteina", label: "Proteína" },
  { href: "/productos?coleccion=sueno", label: "Sueño" },
];

export function Navbar() {
  const { totalQuantity, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Barra de anuncio — estética "supplement facts" */}
      <div className="bg-vf-green text-vf-white">
        <p className="mx-auto max-w-7xl px-4 py-1.5 text-center font-mono text-[0.65rem] uppercase tracking-[0.15em]">
          Envío gratis desde $150.000 · 30 días de garantía de devolución
        </p>
      </div>

      <nav
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-vf-dark/10 bg-vf-white/90 backdrop-blur-md"
            : "border-transparent bg-vf-white"
        }`}
        aria-label="Principal"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="VitaFresh — inicio">
            <Image
              src="/logo.png"
              alt="VitaFresh"
              width={1194}
              height={571}
              priority
              className="h-auto w-32 sm:w-36"
            />
          </Link>

          {/* Links desktop */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-vf-dark/80 transition-colors hover:text-vf-green"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            {/* Carrito */}
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center gap-2 rounded-full px-3 py-2 text-vf-dark transition-colors hover:bg-vf-light"
              aria-label={`Abrir carrito, ${totalQuantity} ${totalQuantity === 1 ? "artículo" : "artículos"}`}
            >
              <CartIcon />
              <AnimatePresence>
                {totalQuantity > 0 && (
                  <motion.span
                    key={totalQuantity}
                    initial={reduce ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-vf-warm px-1 font-mono text-[0.65rem] font-bold text-vf-dark"
                  >
                    {totalQuantity}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Hamburguesa mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full p-2 text-vf-dark hover:bg-vf-light md:hidden"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        {/* Menú mobile */}
        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-vf-dark/10 bg-vf-white md:hidden"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-5 py-3 text-base font-medium text-vf-dark/80 hover:bg-vf-light hover:text-vf-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-2 4h12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
      )}
    </svg>
  );
}
