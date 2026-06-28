"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "./CartProvider";
import { ShopifyImage } from "@/components/ShopifyImage";
import { formatMoney } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isOpen,
    pending,
    error,
    closeCart,
    updateItem,
    removeItem,
    clearError,
  } = useCart();
  const reduce = useReducedMotion();

  // Cerrar con Escape + bloquear scroll del body.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  const lines = cart?.lines ?? [];
  const isEmpty = lines.length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-vf-dark/40"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-vf-white shadow-lift"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-vf-dark/10 px-5 py-4">
              <h2 className="flex items-baseline gap-2 text-lg font-extrabold text-vf-dark">
                Tu carrito
                {cart && cart.totalQuantity > 0 && (
                  <span className="font-mono text-sm font-normal text-vf-green">
                    ({cart.totalQuantity})
                  </span>
                )}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full p-2 text-vf-dark/70 hover:bg-vf-light"
                aria-label="Cerrar carrito"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {error && (
              <div className="mx-5 mt-4 flex items-start gap-2 border-l-2 border-vf-warm bg-vf-warm/10 p-3 text-sm text-vf-dark">
                <span className="flex-1">{error}</span>
                <button onClick={clearError} aria-label="Descartar aviso" className="text-vf-dark/50">×</button>
              </div>
            )}

            {/* Cuerpo */}
            {isEmpty ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="vf-facts flex h-16 w-16 items-center justify-center rounded-none text-vf-green">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-2 4h12" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-vf-dark/70">Tu carrito está vacío.</p>
                <Link
                  href="/productos"
                  onClick={closeCart}
                  className="rounded-full bg-vf-green px-6 py-2.5 text-sm font-semibold text-vf-white transition-colors hover:bg-vf-green-700"
                >
                  Explorar productos
                </Link>
              </div>
            ) : (
              <ul className="flex-1 divide-y divide-vf-dark/10 overflow-y-auto px-5">
                {lines.map((line) => (
                  <li key={line.id} className="flex gap-4 py-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[4px_14px_4px_14px] bg-vf-light">
                      <ShopifyImage image={line.image} alt={line.title} sizes="80px" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <Link
                          href={`/productos/${line.productHandle}`}
                          onClick={closeCart}
                          className="text-sm font-semibold leading-tight text-vf-dark hover:text-vf-green"
                        >
                          {line.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.id)}
                          disabled={pending}
                          className="text-vf-dark/40 hover:text-vf-warm disabled:opacity-50"
                          aria-label={`Quitar ${line.title}`}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                      {line.variantTitle !== "Default" && (
                        <span className="text-xs text-vf-dark/50">{line.variantTitle}</span>
                      )}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <QtyStepper
                          value={line.quantity}
                          disabled={pending}
                          onChange={(q) => updateItem(line.id, q)}
                        />
                        <span className="font-mono text-sm font-semibold text-vf-dark">
                          {formatMoney(line.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Footer / checkout */}
            {!isEmpty && cart && (
              <div className="border-t border-vf-dark/10 px-5 py-4">
                <div className="mb-1 flex items-center justify-between text-sm text-vf-dark/70">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatMoney(cart.cost.subtotal)}</span>
                </div>
                <p className="mb-3 text-xs text-vf-dark/50">
                  Impuestos y envío se calculan en el checkout.
                </p>
                <a
                  href={cart.checkoutUrl}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-vf-warm px-6 py-3.5 text-sm font-bold text-vf-dark transition-transform hover:scale-[1.01] active:scale-100"
                >
                  Ir a pagar · {formatMoney(cart.cost.subtotal)}
                </a>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2 w-full py-2 text-center text-sm text-vf-dark/60 hover:text-vf-green"
                >
                  Seguir comprando
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function QtyStepper({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange: (q: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center rounded-full border border-vf-dark/15">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={disabled}
        className="flex h-7 w-7 items-center justify-center text-vf-dark/70 hover:text-vf-green disabled:opacity-40"
        aria-label="Reducir cantidad"
      >
        −
      </button>
      <span className="w-7 text-center font-mono text-sm" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={disabled}
        className="flex h-7 w-7 items-center justify-center text-vf-dark/70 hover:text-vf-green disabled:opacity-40"
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}
