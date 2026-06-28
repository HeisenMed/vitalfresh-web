import type { Money } from "./commerce/types";

/** Formatea Money según su moneda. Locale es-CO por defecto. */
export function formatMoney(money: Money, locale = "es-CO"): string {
  const amount = Number(money.amount);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: money.currencyCode,
      // COP no usa decimales; el resto sí.
      minimumFractionDigits: money.currencyCode === "COP" ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount} ${money.currencyCode}`;
  }
}

/** Devuelve el % de descuento entre compareAtPrice y price, o null. */
export function discountPercent(
  price: Money,
  compareAt: Money | null
): number | null {
  if (!compareAt) return null;
  const p = Number(price.amount);
  const c = Number(compareAt.amount);
  if (!Number.isFinite(p) || !Number.isFinite(c) || c <= p) return null;
  return Math.round(((c - p) / c) * 100);
}
