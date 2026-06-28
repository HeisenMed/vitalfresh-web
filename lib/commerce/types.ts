/**
 * Tipos genéricos de comercio — independientes del backend.
 * Los componentes y páginas SOLO conocen estos tipos.
 * Cambiar de Shopify a backend propio = reimplementar el provider,
 * estos tipos no cambian. Ver lib/commerce/provider.ts.
 */

export interface Money {
  /** Monto decimal como string para evitar errores de float. Ej: "29.90" */
  amount: string;
  /** ISO 4217. Ej: "COP", "USD" */
  currencyCode: string;
}

export interface Image {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: SelectedOption[];
  image: Image | null;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  featuredImage: Image | null;
  images: Image[];
  /** Rango de precio entre variantes (min suele ser el precio mostrado). */
  priceRange: { min: Money; max: Money };
  variants: ProductVariant[];
  options: ProductOption[];
  tags: string[];
  vendor: string;
  availableForSale: boolean;
  /** Handles de las colecciones a las que pertenece (para filtros/badges). */
  collectionHandles: string[];
  /** Categoría principal mostrada como badge (primera colección o tag). */
  category: string | null;
  rating: number | null;
  reviewCount: number | null;
  /** Firma de marca: contenido del panel de información (metafields). */
  ingredients: string | null;
  nutritionFacts: string | null;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image | null;
}

export interface CartItem {
  /** ID de la línea del carrito (para update/remove). */
  id: string;
  /** ID de la variante (merchandise). */
  merchandiseId: string;
  productHandle: string;
  title: string;
  variantTitle: string;
  quantity: number;
  image: Image | null;
  unitPrice: Money;
  lineTotal: Money;
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotal: Money;
    total: Money;
    tax: Money | null;
  };
  lines: CartItem[];
}

export interface CartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface CartLineUpdateInput {
  id: string;
  quantity: number;
}

export type ProductSortKey =
  | "RELEVANCE"
  | "BEST_SELLING"
  | "CREATED"
  | "PRICE"
  | "TITLE";

export interface ProductsQuery {
  first?: number;
  after?: string;
  /** Filtrar por handle de colección. */
  collectionHandle?: string;
  sortKey?: ProductSortKey;
  reverse?: boolean;
  /** Búsqueda de texto libre (sintaxis de Shopify search). */
  query?: string;
}

export interface PageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

export interface Paginated<T> {
  items: T[];
  pageInfo: PageInfo;
}
