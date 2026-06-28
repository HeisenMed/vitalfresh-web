import type { ProductSortKey } from "./commerce/types";

/** Opciones de orden expuestas en la UI (clave en español para la URL). */
export const SORT_OPTIONS = [
  { value: "destacados", label: "Destacados" },
  { value: "novedades", label: "Novedades" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "nombre", label: "Nombre A–Z" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

/** Traduce el valor de la URL a parámetros de la Storefront API. */
export function resolveSort(value: string | undefined): {
  sortKey: ProductSortKey;
  reverse: boolean;
} {
  switch (value) {
    case "novedades":
      return { sortKey: "CREATED", reverse: true };
    case "precio-asc":
      return { sortKey: "PRICE", reverse: false };
    case "precio-desc":
      return { sortKey: "PRICE", reverse: true };
    case "nombre":
      return { sortKey: "TITLE", reverse: false };
    case "destacados":
    default:
      return { sortKey: "BEST_SELLING", reverse: false };
  }
}
