/**
 * Implementación Shopify del CommerceProvider.
 * Transporte GraphQL + orquestación de queries/transforms.
 * NO exporta tipos de Shopify hacia afuera: siempre devuelve tipos genéricos.
 */

import type { CommerceProvider } from "../provider";
import type {
  Cart,
  CartLineInput,
  CartLineUpdateInput,
  Collection,
  Paginated,
  Product,
  ProductsQuery,
} from "../types";
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  GET_CART_QUERY,
  GET_COLLECTION_BY_HANDLE_QUERY,
  GET_COLLECTION_PRODUCTS_QUERY,
  GET_COLLECTIONS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCTS_QUERY,
  GET_RELATED_PRODUCTS_QUERY,
} from "./queries";
import { transformCart, transformCollection, transformProduct } from "./transforms";
import type {
  ShopifyCart,
  ShopifyCollection,
  ShopifyPageInfo,
  ShopifyProduct,
  ShopifyUserError,
} from "./types";

const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ?? "2026-04";

const DEFAULT_REVALIDATE = 60 * 10; // 10 min para datos de catálogo

export class CommerceConfigError extends Error {}
export class CommerceRequestError extends Error {}

function endpoint(): string {
  if (!DOMAIN || !TOKEN) {
    throw new CommerceConfigError(
      "Faltan NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN o NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN. " +
        "Copia .env.local.example a .env.local y rellena las credenciales (ver docs/SHOPIFY-SETUP.md)."
    );
  }
  const host = DOMAIN.replace(/^https?:\/\//, "");
  return `https://${host}/api/${API_VERSION}/graphql.json`;
}

interface FetchOptions {
  /** Segundos de revalidación. Usar 0 (no-store) para mutaciones/carrito. */
  revalidate?: number;
  cache?: RequestCache;
}

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  opts: FetchOptions = {}
): Promise<T> {
  const url = endpoint();

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": TOKEN as string,
      },
      body: JSON.stringify({ query, variables }),
      ...(opts.cache ? { cache: opts.cache } : {}),
      next:
        opts.cache === "no-store"
          ? undefined
          : { revalidate: opts.revalidate ?? DEFAULT_REVALIDATE },
    });
  } catch (err) {
    throw new CommerceRequestError(
      `No se pudo contactar Shopify: ${(err as Error).message}`
    );
  }

  if (!res.ok) {
    throw new CommerceRequestError(
      `Shopify respondió ${res.status} ${res.statusText}`
    );
  }

  const json = (await res.json()) as {
    data?: T;
    errors?: { message: string }[];
  };

  if (json.errors?.length) {
    throw new CommerceRequestError(
      `GraphQL: ${json.errors.map((e) => e.message).join("; ")}`
    );
  }
  if (!json.data) {
    throw new CommerceRequestError("Respuesta de Shopify sin datos.");
  }
  return json.data;
}

function throwUserErrors(errors: ShopifyUserError[] | undefined, action: string) {
  if (errors?.length) {
    throw new CommerceRequestError(
      `No se pudo ${action}: ${errors.map((e) => e.message).join("; ")}`
    );
  }
}

export class ShopifyCommerceProvider implements CommerceProvider {
  async getProducts(params: ProductsQuery = {}): Promise<Paginated<Product>> {
    const {
      first = 12,
      after,
      collectionHandle,
      sortKey = "BEST_SELLING",
      reverse = false,
      query,
    } = params;

    if (collectionHandle) {
      const data = await shopifyFetch<{
        collection: {
          products: { nodes: ShopifyProduct[]; pageInfo: ShopifyPageInfo };
        } | null;
      }>(GET_COLLECTION_PRODUCTS_QUERY, {
        handle: collectionHandle,
        first,
        after,
        sortKey: sortKey === "RELEVANCE" ? "COLLECTION_DEFAULT" : sortKey,
        reverse,
      });
      const conn = data.collection?.products;
      return {
        items: (conn?.nodes ?? []).map(transformProduct),
        pageInfo: conn?.pageInfo ?? { hasNextPage: false, endCursor: null },
      };
    }

    const data = await shopifyFetch<{
      products: { nodes: ShopifyProduct[]; pageInfo: ShopifyPageInfo };
    }>(GET_PRODUCTS_QUERY, { first, after, sortKey, reverse, query });
    return {
      items: data.products.nodes.map(transformProduct),
      pageInfo: data.products.pageInfo,
    };
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    const data = await shopifyFetch<{ product: ShopifyProduct | null }>(
      GET_PRODUCT_BY_HANDLE_QUERY,
      { handle }
    );
    return data.product ? transformProduct(data.product) : null;
  }

  async getRelatedProducts(handle: string, limit = 4): Promise<Product[]> {
    const data = await shopifyFetch<{
      productRecommendations: ShopifyProduct[] | null;
    }>(GET_RELATED_PRODUCTS_QUERY, { handle, limit });
    return (data.productRecommendations ?? [])
      .slice(0, limit)
      .map(transformProduct);
  }

  async getCollections(): Promise<Collection[]> {
    const data = await shopifyFetch<{
      collections: { nodes: ShopifyCollection[] };
    }>(GET_COLLECTIONS_QUERY, { first: 20 });
    return data.collections.nodes.map(transformCollection);
  }

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    const data = await shopifyFetch<{ collection: ShopifyCollection | null }>(
      GET_COLLECTION_BY_HANDLE_QUERY,
      { handle }
    );
    return data.collection ? transformCollection(data.collection) : null;
  }

  async createCart(lines: CartLineInput[] = []): Promise<Cart> {
    const data = await shopifyFetch<{
      cartCreate: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
    }>(CART_CREATE_MUTATION, { lines }, { cache: "no-store" });
    throwUserErrors(data.cartCreate.userErrors, "crear el carrito");
    return transformCart(data.cartCreate.cart);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const data = await shopifyFetch<{ cart: ShopifyCart | null }>(
      GET_CART_QUERY,
      { cartId },
      { cache: "no-store" }
    );
    return data.cart ? transformCart(data.cart) : null;
  }

  async addToCart(cartId: string, lines: CartLineInput[]): Promise<Cart> {
    const data = await shopifyFetch<{
      cartLinesAdd: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
    }>(CART_LINES_ADD_MUTATION, { cartId, lines }, { cache: "no-store" });
    throwUserErrors(data.cartLinesAdd.userErrors, "agregar al carrito");
    return transformCart(data.cartLinesAdd.cart);
  }

  async updateCartLines(
    cartId: string,
    lines: CartLineUpdateInput[]
  ): Promise<Cart> {
    const data = await shopifyFetch<{
      cartLinesUpdate: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
    }>(CART_LINES_UPDATE_MUTATION, { cartId, lines }, { cache: "no-store" });
    throwUserErrors(data.cartLinesUpdate.userErrors, "actualizar el carrito");
    return transformCart(data.cartLinesUpdate.cart);
  }

  async removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
    const data = await shopifyFetch<{
      cartLinesRemove: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
    }>(CART_LINES_REMOVE_MUTATION, { cartId, lineIds }, { cache: "no-store" });
    throwUserErrors(data.cartLinesRemove.userErrors, "quitar del carrito");
    return transformCart(data.cartLinesRemove.cart);
  }
}
