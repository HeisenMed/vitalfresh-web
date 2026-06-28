import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  CatalogSidebar,
  CatalogToolbar,
} from "@/components/catalog/CatalogControls";
import { fetchCollectionByHandle, fetchCollections, fetchProducts } from "@/lib/commerce/data";
import { resolveSort } from "@/lib/catalog";

interface PageProps {
  searchParams: Promise<{ coleccion?: string; orden?: string; q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { coleccion } = await searchParams;
  if (coleccion) {
    const col = await fetchCollectionByHandle(coleccion);
    if (col) {
      return {
        title: col.title,
        description: col.description || `Productos de ${col.title} en VitaFresh.`,
      };
    }
  }
  return {
    title: "Catálogo",
    description: "Todos los suplementos y vitaminas de VitaFresh.",
  };
}

export default async function CatalogPage({ searchParams }: PageProps) {
  const { coleccion, orden, q } = await searchParams;
  const { sortKey, reverse } = resolveSort(orden);

  const [collections, { items: products }, activeCol] = await Promise.all([
    fetchCollections(),
    fetchProducts({
      first: 24,
      collectionHandle: coleccion,
      sortKey,
      reverse,
      query: q,
    }),
    coleccion ? fetchCollectionByHandle(coleccion) : Promise.resolve(null),
  ]);

  const title = activeCol?.title ?? "Todos los productos";
  const description =
    activeCol?.description ??
    "Fórmulas limpias para cada objetivo. Filtra por categoría y encuentra la tuya.";

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <header className="mb-8">
        <nav aria-label="Migas de pan" className="mb-3 font-mono text-xs text-vf-dark/50">
          <Link href="/" className="hover:text-vf-green">Inicio</Link>
          <span className="mx-1.5">/</span>
          <Link href="/productos" className="hover:text-vf-green">Productos</Link>
          {activeCol && (
            <>
              <span className="mx-1.5">/</span>
              <span className="text-vf-dark/70">{activeCol.title}</span>
            </>
          )}
        </nav>
        <h1 className="text-4xl text-vf-dark sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-vf-dark/70">{description}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <CatalogSidebar collections={collections} />

        <div>
          <CatalogToolbar collections={collections} count={products.length} />

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-[8px_24px_8px_24px] border border-dashed border-vf-dark/15 py-20 text-center">
              <p className="text-vf-dark/70">
                No encontramos productos en esta categoría.
              </p>
              <Link
                href="/productos"
                className="rounded-full bg-vf-green px-6 py-2.5 text-sm font-semibold text-vf-white hover:bg-vf-green-700"
              >
                Ver todo el catálogo
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product, i) => (
                <Reveal key={product.id} delay={(i % 4) * 0.04}>
                  <ProductCard product={product} priority={i < 4} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
