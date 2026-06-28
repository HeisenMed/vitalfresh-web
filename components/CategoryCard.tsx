import Link from "next/link";
import { ShopifyImage } from "@/components/ShopifyImage";
import type { Collection } from "@/lib/commerce/types";

interface CategoryCardProps {
  collection: Collection;
  /** Índice para alternar el sentido del radio asimétrico. */
  index?: number;
}

export function CategoryCard({ collection, index = 0 }: CategoryCardProps) {
  const radius =
    index % 2 === 0
      ? "rounded-[8px_28px_8px_28px]"
      : "rounded-[28px_8px_28px_8px]";

  return (
    <Link
      href={`/productos?coleccion=${collection.handle}`}
      className={`group relative block aspect-[4/5] overflow-hidden ${radius} bg-vf-green`}
    >
      <ShopifyImage
        image={collection.image}
        alt={collection.title}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-vf-dark/70 via-vf-dark/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="font-display text-lg font-extrabold text-vf-white">
          {collection.title}
        </h3>
        <span className="mt-1 inline-flex items-center gap-1 font-mono text-[0.65rem] uppercase tracking-wider text-vf-lime opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Ver productos
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
