"use client";

import { useState } from "react";
import { ShopifyImage } from "@/components/ShopifyImage";
import type { Image } from "@/lib/commerce/types";

export function ProductGallery({
  images,
  title,
}: {
  images: Image[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const gallery = images.length ? images : [null];
  const current = gallery[active] ?? null;

  return (
    <div className="lg:sticky lg:top-28">
      <div className="relative aspect-square overflow-hidden rounded-[10px_36px_10px_36px] bg-vf-light">
        <ShopifyImage
          image={current}
          alt={title}
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {gallery.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {gallery.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === active}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-[4px_14px_4px_14px] bg-vf-light ring-2 transition-all ${
                i === active ? "ring-vf-green" : "ring-transparent hover:ring-vf-lime"
              }`}
            >
              <ShopifyImage image={img} alt={`${title} ${i + 1}`} sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
