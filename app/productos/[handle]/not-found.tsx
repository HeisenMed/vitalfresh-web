import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-4 text-center">
      <span className="vf-facts px-3 py-1 text-vf-green">Error 404</span>
      <h1 className="text-3xl text-vf-dark sm:text-4xl">
        No encontramos ese producto
      </h1>
      <p className="text-vf-dark/70">
        Puede que se haya agotado o cambiado de nombre. Explora el catálogo
        completo para encontrar lo que buscas.
      </p>
      <Link
        href="/productos"
        className="rounded-full bg-vf-green px-6 py-3 text-sm font-semibold text-vf-white hover:bg-vf-green-700"
      >
        Ver todos los productos
      </Link>
    </main>
  );
}
