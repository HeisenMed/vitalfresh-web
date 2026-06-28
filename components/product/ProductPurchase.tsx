"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { discountPercent, formatMoney } from "@/lib/format";
import type { Product, ProductVariant } from "@/lib/commerce/types";

function matchVariant(
  product: Product,
  selected: Record<string, string>
): ProductVariant | undefined {
  return product.variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value)
  );
}

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem, pending } = useCart();
  const [adding, setAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const firstAvailable =
    product.variants.find((v) => v.availableForSale) ?? product.variants[0];

  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    firstAvailable?.selectedOptions.forEach((o) => (init[o.name] = o.value));
    return init;
  });

  const variant = useMemo(
    () => matchVariant(product, selected) ?? firstAvailable,
    [product, selected, firstAvailable]
  );

  const price = variant?.price ?? product.priceRange.min;
  const discount = discountPercent(price, variant?.compareAtPrice ?? null);
  const available = variant?.availableForSale ?? false;

  // Mostrar selectores solo si hay opciones reales (no "Title/Default").
  const realOptions = product.options.filter(
    (o) => !(o.values.length === 1 && o.values[0] === "Default")
  );

  async function handleAdd() {
    if (!variant || !available) return;
    setAdding(true);
    await addItem(variant.id, quantity);
    setAdding(false);
  }

  const busy = adding || pending;

  return (
    <>
      {/* Precio */}
      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-mono text-2xl font-bold text-vf-dark">
          {formatMoney(price)}
        </span>
        {variant?.compareAtPrice && discount && (
          <>
            <span className="font-mono text-base text-vf-dark/40 line-through">
              {formatMoney(variant.compareAtPrice)}
            </span>
            <span className="bg-vf-warm px-2 py-0.5 font-mono text-xs font-bold text-vf-dark">
              −{discount}%
            </span>
          </>
        )}
      </div>

      {/* Selectores de variante */}
      {realOptions.map((option) => (
        <fieldset key={option.id} className="mt-6">
          <legend className="mb-2 font-mono text-xs uppercase tracking-wider text-vf-dark/60">
            {option.name}
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected = selected[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setSelected((s) => ({ ...s, [option.name]: value }))
                  }
                  aria-pressed={isSelected}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? "border-vf-green bg-vf-green text-vf-white"
                      : "border-vf-dark/15 text-vf-dark hover:border-vf-green"
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {/* Cantidad + agregar (desktop / inline) */}
      <div className="mt-7 flex items-center gap-3">
        <div className="flex items-center rounded-full border border-vf-dark/15">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center text-lg text-vf-dark/70 hover:text-vf-green"
            aria-label="Reducir cantidad"
          >
            −
          </button>
          <span className="w-8 text-center font-mono" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-11 w-11 items-center justify-center text-lg text-vf-dark/70 hover:text-vf-green"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!available || busy}
          className="flex-1 rounded-full bg-vf-green px-6 py-3.5 text-sm font-bold text-vf-white shadow-card transition-all hover:bg-vf-green-700 hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-50"
        >
          {!available ? "Agotado" : busy ? "Agregando…" : "Agregar al carrito"}
        </button>
      </div>

      {/* Barra sticky — solo mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-vf-dark/10 bg-vf-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="leading-tight">
          <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-vf-dark/50">
            {product.title}
          </span>
          <span className="font-mono text-base font-bold text-vf-dark">
            {formatMoney(price)}
          </span>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={!available || busy}
          className="flex-1 rounded-full bg-vf-warm px-5 py-3 text-sm font-bold text-vf-dark disabled:opacity-50"
        >
          {!available ? "Agotado" : busy ? "Agregando…" : "Agregar"}
        </button>
      </div>
    </>
  );
}
