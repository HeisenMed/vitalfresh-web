import type { Product } from "@/lib/commerce/types";

/**
 * Panel de información / ingredientes — elemento firma de marca.
 * Renderiza ingredientes y, si existe, la información nutricional.
 */
export function SupplementFacts({ product }: { product: Product }) {
  if (!product.ingredients && !product.nutritionFacts) return null;

  // nutritionFacts puede venir como "Etiqueta: valor" por línea.
  const nutritionRows = (product.nutritionFacts ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split(":");
      return { label: label.trim(), value: rest.join(":").trim() };
    });

  return (
    <div className="vf-facts max-w-sm p-5">
      <h2 className="text-base font-bold tracking-tight text-vf-dark">
        Información del suplemento
      </h2>
      <div className="vf-rule my-2 border-b-[3px]" />

      {nutritionRows.length > 0 && (
        <>
          <p className="mb-1 text-[0.6rem] text-vf-dark/60">Por porción</p>
          <ul className="mb-4">
            {nutritionRows.map((row, i) => (
              <li
                key={i}
                className="flex items-center justify-between gap-3 border-b border-vf-dark/15 py-1.5 text-[0.7rem]"
              >
                <span className="text-vf-dark/80">{row.label}</span>
                <span className="font-bold text-vf-green">{row.value}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {product.ingredients && (
        <div className="text-[0.7rem] leading-relaxed">
          <p className="mb-1 font-bold text-vf-dark">Ingredientes</p>
          <p className="normal-case text-vf-dark/75">{product.ingredients}</p>
        </div>
      )}
    </div>
  );
}