import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/lib/commerce/types";

export function FeaturedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="bg-vf-light/60 py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeading
          eyebrow="Más vendidos"
          title="Los favoritos de la comunidad"
          action={
            <Link
              href="/productos"
              className="hidden rounded-full border border-vf-green px-5 py-2.5 text-sm font-semibold text-vf-green transition-colors hover:bg-vf-green hover:text-vf-white sm:inline-block"
            >
              Ver todo el catálogo
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.05}>
              <ProductCard product={product} priority={i < 4} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/productos"
            className="inline-block rounded-full border border-vf-green px-6 py-3 text-sm font-semibold text-vf-green"
          >
            Ver todo el catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
