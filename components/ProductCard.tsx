"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { ShopifyImage } from "@/components/ShopifyImage";
import { discountPercent, formatMoney } from "@/lib/format";
import type { Product } from "@/lib/commerce/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, pending } = useCart();
  const [adding, setAdding] = useState(false);

  const variant =
    product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const price = variant?.price ?? product.priceRange.min;
  const discount = discountPercent(price, variant?.compareAtPrice ?? null);
  const soldOut = !product.availableForSale;

  async function handleAdd() {
    if (!variant || soldOut) return;
    setAdding(true);
    await addItem(variant.id, 1);
    setAdding(false);
  }

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/productos/${product.handle}`}
        className="relative block aspect-square overflow-hidden rounded-[6px_22px_6px_22px] bg-vf-light"
      >
        <ShopifyImage
          image={product.featuredImage}
          alt={product.title}
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges — estética supplement facts */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.category && (
            <span className="bg-vf-white/95 px-2 py-0.5 font-mono text-[0.6rem] font-medium uppercase tracking-wider text-vf-green">
              {product.category}
            </span>
          )}
          {discount && (
            <span className="bg-vf-warm px-2 py-0.5 font-mono text-[0.6rem] font-bold uppercase tracking-wider text-vf-dark">
              −{discount}%
            </span>
          )}
        </div>

        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-vf-white/70">
            <span className="font-mono text-xs uppercase tracking-widest text-vf-dark">
              Agotado
            </span>
          </div>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-snug text-vf-dark">
            <Link href={`/productos/${product.handle}`} className="hover:text-vf-green">
              {product.title}
            </Link>
          </h3>
          {product.rating != null && (
            <span className="flex shrink-0 items-center gap-0.5 font-mono text-xs text-vf-dark/60">
              <span className="text-vf-warm">★</span>
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-mono text-sm font-semibold text-vf-dark">
            {formatMoney(price)}
          </span>
          {variant?.compareAtPrice && discount && (
            <span className="font-mono text-xs text-vf-dark/40 line-through">
              {formatMoney(variant.compareAtPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut || adding || pending}
          className="mt-3 w-full rounded-full border border-vf-green bg-transparent py-2 text-xs font-semibold text-vf-green transition-colors hover:bg-vf-green hover:text-vf-white disabled:cursor-not-allowed disabled:opacity-50 group-hover:bg-vf-green group-hover:text-vf-white"
        >
          {soldOut ? "Agotado" : adding ? "Agregando…" : "Agregar al carrito"}
        </button>
      </div>
    </article>
  );
}
