/**
 * Normalización: respuestas crudas de Shopify → tipos genéricos de comercio.
 * Único lugar que conoce la forma de los datos de Shopify.
 */

import type {
  Cart,
  CartItem,
  Collection,
  Image,
  Money,
  Product,
  ProductVariant,
} from "../types";
import type {
  ShopifyCart,
  ShopifyCartLine,
  ShopifyCollection,
  ShopifyImage,
  ShopifyMoney,
  ShopifyProduct,
  ShopifyVariant,
} from "./types";

function transformMoney(m: ShopifyMoney): Money {
  return { amount: m.amount, currencyCode: m.currencyCode };
}

function transformImage(img: ShopifyImage | null): Image | null {
  if (!img) return null;
  return {
    url: img.url,
    altText: img.altText,
    width: img.width,
    height: img.height,
  };
}

function transformVariant(v: ShopifyVariant): ProductVariant {
  return {
    id: v.id,
    title: v.title,
    availableForSale: v.availableForSale,
    price: transformMoney(v.price),
    compareAtPrice: v.compareAtPrice ? transformMoney(v.compareAtPrice) : null,
    selectedOptions: v.selectedOptions,
    image: transformImage(v.image),
  };
}

function parseNumber(value: string | null | undefined): number | null {
  if (value == null) return null;
  // Los metafields de rating pueden venir como JSON {"value":"4.8","scale_max":"5"}
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed === "object" && parsed?.value != null) {
      const n = Number(parsed.value);
      return Number.isFinite(n) ? n : null;
    }
  } catch {
    /* no es JSON, sigue */
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function transformProduct(p: ShopifyProduct): Product {
  const collectionHandles = p.collections.nodes.map((c) => c.handle);
  const category =
    p.collections.nodes[0]?.title ?? p.tags[0] ?? null;

  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    description: p.description,
    descriptionHtml: p.descriptionHtml,
    featuredImage: transformImage(p.featuredImage),
    images: p.images.nodes.map((i) => transformImage(i)!).filter(Boolean),
    priceRange: {
      min: transformMoney(p.priceRange.minVariantPrice),
      max: transformMoney(p.priceRange.maxVariantPrice),
    },
    variants: p.variants.nodes.map(transformVariant),
    options: p.options,
    tags: p.tags,
    vendor: p.vendor,
    availableForSale: p.availableForSale,
    collectionHandles,
    category,
    rating: parseNumber(p.ratingMetafield?.value ?? null),
    reviewCount: parseNumber(p.ratingCountMetafield?.value ?? null),
    ingredients: p.ingredientsMetafield?.value ?? null,
    nutritionFacts: p.nutritionMetafield?.value ?? null,
  };
}

export function transformCollection(c: ShopifyCollection): Collection {
  return {
    id: c.id,
    handle: c.handle,
    title: c.title,
    description: c.description,
    image: transformImage(c.image),
  };
}

function transformCartLine(line: ShopifyCartLine): CartItem {
  return {
    id: line.id,
    merchandiseId: line.merchandise.id,
    productHandle: line.merchandise.product.handle,
    title: line.merchandise.product.title,
    variantTitle: line.merchandise.title,
    quantity: line.quantity,
    image: transformImage(line.merchandise.image),
    unitPrice: transformMoney(line.merchandise.price),
    lineTotal: transformMoney(line.cost.totalAmount),
  };
}

export function transformCart(c: ShopifyCart): Cart {
  return {
    id: c.id,
    checkoutUrl: c.checkoutUrl,
    totalQuantity: c.totalQuantity,
    cost: {
      subtotal: transformMoney(c.cost.subtotalAmount),
      total: transformMoney(c.cost.totalAmount),
      tax: c.cost.totalTaxAmount
        ? transformMoney(c.cost.totalTaxAmount)
        : null,
    },
    lines: c.lines.nodes.map(transformCartLine),
  };
}
