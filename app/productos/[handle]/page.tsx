import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { SupplementFacts } from "@/components/product/SupplementFacts";
import { RelatedProducts } from "@/components/sections/RelatedProducts";
import { fetchProductByHandle, fetchRelatedProducts } from "@/lib/commerce/data";

interface PageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await fetchProductByHandle(handle);
  if (!product) return { title: "Producto no encontrado" };

  const image = product.featuredImage?.url;
  return {
    title: product.title,
    description:
      product.description ||
      `${product.title} — suplemento de VitaFresh con ingredientes limpios.`,
    openGraph: {
      title: product.title,
      description: product.description,
      type: "website",
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = await fetchProductByHandle(handle);
  if (!product) notFound();

  const related = await fetchRelatedProducts(handle, 4);

  return (
    <main className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 lg:py-12">
        <nav aria-label="Migas de pan" className="mb-6 font-mono text-xs text-vf-dark/50">
          <Link href="/" className="hover:text-vf-green">Inicio</Link>
          <span className="mx-1.5">/</span>
          <Link href="/productos" className="hover:text-vf-green">Productos</Link>
          <span className="mx-1.5">/</span>
          <span className="text-vf-dark/70">{product.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} title={product.title} />

          <div>
            {product.category && (
              <span className="bg-vf-light px-2 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-wider text-vf-green">
                {product.category}
              </span>
            )}
            <h1 className="mt-3 text-3xl text-vf-dark sm:text-4xl">
              {product.title}
            </h1>

            {product.rating != null && (
              <div className="mt-2 flex items-center gap-2 font-mono text-sm text-vf-dark/60">
                <span className="text-vf-warm">★</span>
                {product.rating.toFixed(1)}
                {product.reviewCount != null && (
                  <span className="text-vf-dark/40">
                    ({product.reviewCount.toLocaleString("es-CO")} reseñas)
                  </span>
                )}
              </div>
            )}

            <ProductPurchase product={product} />

            {/* Beneficios rápidos */}
            <ul className="mt-7 grid grid-cols-2 gap-3 border-t border-vf-dark/10 pt-6 font-mono text-[0.7rem] uppercase tracking-wide text-vf-dark/60">
              <li className="flex items-center gap-2"><Dot /> Envío 24–48h</li>
              <li className="flex items-center gap-2"><Dot /> 30 días de garantía</li>
              <li className="flex items-center gap-2"><Dot /> Análisis de laboratorio</li>
              <li className="flex items-center gap-2"><Dot /> Sin rellenos</li>
            </ul>

            {/* Descripción */}
            {product.descriptionHtml && (
              <div
                className="prose-vf mt-7 max-w-none text-sm leading-relaxed text-vf-dark/80 [&_p]:mb-3"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            )}

            {/* Panel firma */}
            <div className="mt-8">
              <SupplementFacts product={product} />
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts products={related} />
    </main>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-vf-lime" aria-hidden="true" />;
}
