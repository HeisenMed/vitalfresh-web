/**
 * Punto de entrada de la capa de comercio.
 * Los componentes importan SIEMPRE desde aquí, nunca desde shopify/.
 * Para cambiar de backend: cambiar la línea `commerce = new ...`.
 */

import { CommerceProvider } from "./provider";
import { ShopifyCommerceProvider } from "./shopify/client";

export const commerce: CommerceProvider = new ShopifyCommerceProvider();

/** True si las credenciales de Shopify están presentes (no garantiza validez). */
export function isCommerceConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN
  );
}

export type {
  Cart,
  CartItem,
  CartLineInput,
  CartLineUpdateInput,
  Collection,
  Image,
  Money,
  PageInfo,
  Paginated,
  Product,
  ProductOption,
  ProductsQuery,
  ProductSortKey,
  ProductVariant,
  SelectedOption,
} from "./types";
export type { CommerceProvider } from "./provider";
