/** Skeleton de carga para ProductCard. Sin spinners. */
export function ProductCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col">
      <div className="aspect-square rounded-[6px_22px_6px_22px] bg-vf-light" />
      <div className="mt-3 h-4 w-3/4 rounded bg-vf-light" />
      <div className="mt-2 h-4 w-1/3 rounded bg-vf-light" />
      <div className="mt-3 h-9 w-full rounded-full bg-vf-light" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
