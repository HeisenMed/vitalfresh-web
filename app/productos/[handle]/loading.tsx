export default function ProductLoading() {
  return (
    <main className="mx-auto max-w-7xl animate-pulse px-4 py-8 lg:px-6 lg:py-12">
      <div className="mb-6 h-3 w-48 rounded bg-vf-light" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="aspect-square rounded-[10px_36px_10px_36px] bg-vf-light" />
        <div className="space-y-4">
          <div className="h-5 w-24 rounded bg-vf-light" />
          <div className="h-9 w-3/4 rounded bg-vf-light" />
          <div className="h-7 w-32 rounded bg-vf-light" />
          <div className="h-12 w-full rounded-full bg-vf-light" />
          <div className="h-40 w-full rounded bg-vf-light" />
        </div>
      </div>
    </main>
  );
}
