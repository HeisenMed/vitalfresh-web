import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/lib/commerce/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <h2 className="mb-8 text-2xl text-vf-dark sm:text-3xl">
        También te puede gustar
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 4).map((product, i) => (
          <Reveal key={product.id} delay={i * 0.05}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}