"use client";

import { useState } from "react";
import Image from "next/image";
import type { Image as CommerceImage } from "@/lib/commerce/types";

interface ShopifyImageProps {
  image: CommerceImage | null;
  /** alt explícito; si no, usa image.altText; fallback obligatorio para a11y. */
  alt: string;
  className?: string;
  sizes?: string;
  /** Cuando se conoce el contenedor: usa fill + object-cover. */
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}

const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNFOUY1REIiLz48L3N2Zz4=";

function Placeholder({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-vf-light text-vf-green/40 ${className ?? ""}`}
      aria-hidden="true"
    >
      <span className="font-mono text-xs uppercase tracking-wider">VitaFresh</span>
    </div>
  );
}

/**
 * Wrapper sobre next/image para imágenes del CDN de Shopify (ya optimizadas
 * en origen). Centraliza sizes, blur placeholder, fallback de alt y degradación
 * a placeholder de marca si la imagen no existe o falla al cargar.
 */
export function ShopifyImage({
  image,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  fill = true,
  width,
  height,
  priority = false,
}: ShopifyImageProps) {
  const [failed, setFailed] = useState(false);

  if (!image?.url || failed) {
    return <Placeholder className={className} />;
  }

  const resolvedAlt = alt || image.altText || "";
  const common = {
    src: image.url,
    alt: resolvedAlt,
    sizes,
    className,
    placeholder: "blur" as const,
    blurDataURL: BLUR,
    priority,
    onError: () => setFailed(true),
  };

  if (fill) {
    return <Image {...common} fill />;
  }

  return (
    <Image
      {...common}
      width={width ?? image.width ?? 600}
      height={height ?? image.height ?? 600}
    />
  );
}
