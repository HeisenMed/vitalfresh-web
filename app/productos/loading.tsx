import { ProductGridSkeleton } from "@/components/ProductCardSkeleton";

export default function CatalogLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <div className="mb-8 animate-pulse">
        <div className="h-3 w-40 rounded bg-vf-light" />
        <div className="mt-4 h-10 w-64 rounded bg-vf-light" />
        <div className="mt-3 h-4 w-96 max-w-full rounded bg-vf-light" />
      </div>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <div className="hidden animate-pulse space-y-2 lg:block">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 rounded-full bg-vf-light" />
          ))}
        </div>
        <ProductGridSkeleton count={9} />
      </div>
    </main>
  );
}
