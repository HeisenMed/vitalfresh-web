"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SORT_OPTIONS } from "@/lib/catalog";
import type { Collection } from "@/lib/commerce/types";

function useNavigate() {
  const router = useRouter();
  const params = useSearchParams();
  const activeCollection = params.get("coleccion") ?? "";
  const activeSort = params.get("orden") ?? "destacados";

  const go = (next: { coleccion?: string | null; orden?: string }) => {
    const sp = new URLSearchParams(params.toString());
    if (next.coleccion === null) sp.delete("coleccion");
    else if (next.coleccion !== undefined) sp.set("coleccion", next.coleccion);
    if (next.orden !== undefined) sp.set("orden", next.orden);
    const qs = sp.toString();
    router.push(qs ? `/productos?${qs}` : "/productos", { scroll: false });
  };

  return { activeCollection, activeSort, go };
}

/** Lista de categorías. Reutilizada en sidebar desktop y sheet mobile. */
function CollectionList({
  collections,
  active,
  onSelect,
}: {
  collections: Collection[];
  active: string;
  onSelect: (handle: string | null) => void;
}) {
  const base =
    "w-full rounded-full px-4 py-2 text-left text-sm transition-colors";
  return (
    <nav aria-label="Filtrar por categoría">
      <ul className="space-y-1">
        <li>
          <button
            type="button"
            onClick={() => onSelect(null)}
            aria-current={active === "" ? "true" : undefined}
            className={`${base} ${active === "" ? "bg-vf-green text-vf-white" : "text-vf-dark/75 hover:bg-vf-light"}`}
          >
            Todos los productos
          </button>
        </li>
        {collections.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onSelect(c.handle)}
              aria-current={active === c.handle ? "true" : undefined}
              className={`${base} ${active === c.handle ? "bg-vf-green text-vf-white" : "text-vf-dark/75 hover:bg-vf-light"}`}
            >
              {c.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CatalogSidebar({ collections }: { collections: Collection[] }) {
  const { activeCollection, go } = useNavigate();
  return (
    <aside className="hidden lg:block">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-vf-green">
        Categorías
      </h2>
      <CollectionList
        collections={collections}
        active={activeCollection}
        onSelect={(handle) => go({ coleccion: handle })}
      />
    </aside>
  );
}

export function CatalogToolbar({
  collections,
  count,
}: {
  collections: Collection[];
  count: number;
}) {
  const { activeCollection, activeSort, go } = useNavigate();
  const [sheetOpen, setSheetOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <p className="font-mono text-xs uppercase tracking-wider text-vf-dark/60">
        {count} {count === 1 ? "producto" : "productos"}
      </p>

      <div className="flex items-center gap-2">
        {/* Botón filtros — solo mobile */}
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex items-center gap-2 rounded-full border border-vf-dark/15 px-4 py-2 text-sm font-medium text-vf-dark lg:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
          </svg>
          Filtros
        </button>

        {/* Orden */}
        <label className="sr-only" htmlFor="sort">
          Ordenar productos
        </label>
        <select
          id="sort"
          value={activeSort}
          onChange={(e) => go({ orden: e.target.value })}
          className="rounded-full border border-vf-dark/15 bg-vf-white px-4 py-2 text-sm font-medium text-vf-dark focus:ring-vf-green"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Sheet mobile */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-vf-dark/40 lg:hidden"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="fixed left-0 top-0 z-[70] flex h-full w-80 max-w-[85%] flex-col bg-vf-white p-5 shadow-lift lg:hidden"
              initial={reduce ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.35 }}
              role="dialog"
              aria-modal="true"
              aria-label="Filtros"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold">Filtros</h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="rounded-full p-2 text-vf-dark/70 hover:bg-vf-light"
                  aria-label="Cerrar filtros"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <CollectionList
                collections={collections}
                active={activeCollection}
                onSelect={(handle) => {
                  go({ coleccion: handle });
                  setSheetOpen(false);
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
