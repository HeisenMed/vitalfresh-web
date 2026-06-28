/**
 * Tipos de las respuestas crudas de la Storefront API de Shopify.
 * Solo se usan dentro de lib/commerce/shopify/. transforms.ts los normaliza
 * a los tipos genéricos de lib/commerce/types.ts.
 */

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface ShopifyMetafield {
  value: string;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: ShopifyMoney;
  compareAtPrice: ShopifyMoney | null;
  image: ShopifyImage | null;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  images: { nodes: ShopifyImage[] };
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  options: { id: string; name: string; values: string[] }[];
  variants: { nodes: ShopifyVariant[] };
  collections: { nodes: { handle: string; title: string }[] };
  ratingMetafield: ShopifyMetafield | null;
  ratingCountMetafield: ShopifyMetafield | null;
  ingredientsMetafield: ShopifyMetafield | null;
  nutritionMetafield: ShopifyMetafield | null;
}

export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage | null;
}

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  cost: { totalAmount: ShopifyMoney };
  merchandise: {
    id: string;
    title: string;
    price: ShopifyMoney;
    image: ShopifyImage | null;
    product: { handle: string; title: string };
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: ShopifyMoney;
    totalAmount: ShopifyMoney;
    totalTaxAmount: ShopifyMoney | null;
  };
  lines: { nodes: ShopifyCartLine[] };
}

export interface ShopifyPageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

export interface ShopifyUserError {
  field: string[] | null;
  message: string;
}
