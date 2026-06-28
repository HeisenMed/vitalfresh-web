import { CategoryCard } from "@/components/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { Collection } from "@/lib/commerce/types";

export function CategoryGrid({ collections }: { collections: Collection[] }) {
  if (!collections.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
      <SectionHeading
        eyebrow="Por objetivo"
        title="Encuentra lo que tu cuerpo pide"
        description="Cada fórmula nace de un objetivo concreto. Empieza por el tuyo."
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {collections.slice(0, 5).map((collection, i) => (
          <Reveal key={collection.id} delay={i * 0.06}>
            <CategoryCard collection={collection} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
