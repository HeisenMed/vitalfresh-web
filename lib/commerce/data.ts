/**
 * Helpers de lectura para Server Components.
 * Envuelven el provider y degradan a datos demo si Shopify no está
 * configurado o falla, para que la UI nunca quede vacía en desarrollo.
 */

import { commerce, isCommerceConfigured } from ".";
import { DEMO_COLLECTIONS, DEMO_PRODUCTS } from "./demo";
import type { Collection, Paginated, Product, ProductsQuery } from "./types";

export async function fetchCollections(): Promise<Collection[]> {
  if (!isCommerceConfigured()) return DEMO_COLLECTIONS;
  try {
    const cols = await commerce.getCollections();
    return cols.length ? cols : DEMO_COLLECTIONS;
  } catch {
    return DEMO_COLLECTIONS;
  }
}

export async function fetchCollectionByHandle(
  handle: string
): Promise<Collection | null> {
  if (!isCommerceConfigured())
    return DEMO_COLLECTIONS.find((c) => c.handle === handle) ?? null;
  try {
    return await commerce.getCollectionByHandle(handle);
  } catch {
    return DEMO_COLLECTIONS.find((c) => c.handle === handle) ?? null;
  }
}

export async function fetchFeaturedProducts(limit = 8): Promise<Product[]> {
  if (!isCommerceConfigured()) return DEMO_PRODUCTS.slice(0, limit);
  try {
    const { items } = await commerce.getProducts({ first: limit });
    return items.length ? items : DEMO_PRODUCTS.slice(0, limit);
  } catch {
    return DEMO_PRODUCTS.slice(0, limit);
  }
}

export async function fetchProducts(
  params: ProductsQuery = {}
): Promise<Paginated<Product>> {
  const fallback = (): Paginated<Product> => {
    const items = params.collectionHandle
      ? DEMO_PRODUCTS.filter((p) =>
          p.collectionHandles.includes(params.collectionHandle!)
        )
      : DEMO_PRODUCTS;
    return { items, pageInfo: { hasNextPage: false, endCursor: null } };
  };

  if (!isCommerceConfigured()) return fallback();
  try {
    const res = await commerce.getProducts(params);
    return res.items.length ? res : fallback();
  } catch {
    return fallback();
  }
}

export async function fetchProductByHandle(
  handle: string
): Promise<Product | null> {
  if (!isCommerceConfigured())
    return DEMO_PRODUCTS.find((p) => p.handle === handle) ?? null;
  try {
    const product = await commerce.getProductByHandle(handle);
    return product ?? DEMO_PRODUCTS.find((p) => p.handle === handle) ?? null;
  } catch {
    return DEMO_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }
}

export async function fetchRelatedProducts(
  handle: string,
  limit = 4
): Promise<Product[]> {
  if (!isCommerceConfigured())
    return DEMO_PRODUCTS.filter((p) => p.handle !== handle).slice(0, limit);
  try {
    const related = await commerce.getRelatedProducts(handle, limit);
    return related.length
      ? related
      : DEMO_PRODUCTS.filter((p) => p.handle !== handle).slice(0, limit);
  } catch {
    return DEMO_PRODUCTS.filter((p) => p.handle !== handle).slice(0, limit);
  }
}
