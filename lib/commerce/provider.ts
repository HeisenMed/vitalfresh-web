import type {
  Cart,
  CartLineInput,
  CartLineUpdateInput,
  Collection,
  Paginated,
  Product,
  ProductsQuery,
} from "./types";

/**
 * Interfaz abstracta de comercio. ESTA INTERFAZ NUNCA CAMBIA.
 *
 * Fase 1: shopify/client.ts la implementa (backend Shopify completo).
 * Fase 2: custom/client.ts la implementa (backend propio + Shopify checkout).
 * Fase 3: idem con pasarela propia.
 *
 * Los componentes de UI dependen de esta interfaz, no de Shopify.
 */
export interface CommerceProvider {
  // --- Catálogo (lectura) ---
  getProducts(params?: ProductsQuery): Promise<Paginated<Product>>;
  getProductByHandle(handle: string): Promise<Product | null>;
  getRelatedProducts(handle: string, limit?: number): Promise<Product[]>;

  getCollections(): Promise<Collection[]>;
  getCollectionByHandle(handle: string): Promise<Collection | null>;

  // --- Carrito ---
  createCart(lines?: CartLineInput[]): Promise<Cart>;
  getCart(cartId: string): Promise<Cart | null>;
  addToCart(cartId: string, lines: CartLineInput[]): Promise<Cart>;
  updateCartLines(cartId: string, lines: CartLineUpdateInput[]): Promise<Cart>;
  removeFromCart(cartId: string, lineIds: string[]): Promise<Cart>;
}
