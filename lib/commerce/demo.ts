/**
 * Datos demo — SOLO se usan cuando Shopify no está configurado
 * (isCommerceConfigured() === false), para poder ver el diseño en desarrollo.
 * En producción con credenciales, todo viene de la Storefront API real.
 */

import type { Collection, Product } from "./types";

const cop = (amount: string) => ({ amount, currencyCode: "COP" });

const img = (seed: string, alt: string) => ({
  url: `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=900&q=80`,
  altText: alt,
  width: 900,
  height: 900,
});

export const DEMO_COLLECTIONS: Collection[] = [
  {
    id: "demo-col-1",
    handle: "vitaminas",
    title: "Vitaminas",
    description: "Esenciales del día a día, en dosis que tu cuerpo reconoce.",
    image: img("photo-1550572017-edd951b55104", "Cápsulas de vitaminas"),
  },
  {
    id: "demo-col-2",
    handle: "proteina",
    title: "Proteína",
    description: "Recuperación y masa magra, sin azúcares de relleno.",
    image: img("photo-1593095948071-474c5cc2989d", "Scoop de proteína"),
  },
  {
    id: "demo-col-3",
    handle: "sueno",
    title: "Sueño & Calma",
    description: "Magnesio y melatonina para apagar la mente de noche.",
    image: img("photo-1559757148-5c350d0d3c56", "Gomitas de sueño"),
  },
  {
    id: "demo-col-4",
    handle: "inmunidad",
    title: "Inmunidad",
    description: "Zinc, vitamina C y D para sostener tus defensas.",
    image: img("photo-1607619056574-7b8d3ee536b2", "Frasco de inmunidad"),
  },
  {
    id: "demo-col-5",
    handle: "energia",
    title: "Energía",
    description: "Complejo B y adaptógenos para días largos.",
    image: img("photo-1556228578-8c89e6adf883", "Suplemento de energía"),
  },
];

function demoProduct(
  i: number,
  handle: string,
  title: string,
  price: string,
  compareAt: string | null,
  collection: string,
  imgSeed: string,
  rating: number,
  reviews: number,
  ingredients: string
): Product {
  const featured = img(imgSeed, title);
  return {
    id: `demo-prod-${i}`,
    handle,
    title,
    description: `${title} de VitaFresh. Formulado con ingredientes limpios, sin rellenos innecesarios.`,
    descriptionHtml: `<p>${title} de VitaFresh. Formulado con ingredientes limpios, sin rellenos innecesarios.</p>`,
    featuredImage: featured,
    images: [featured],
    priceRange: { min: cop(price), max: cop(price) },
    variants: [
      {
        id: `demo-var-${i}`,
        title: "Default",
        availableForSale: true,
        price: cop(price),
        compareAtPrice: compareAt ? cop(compareAt) : null,
        selectedOptions: [{ name: "Title", value: "Default" }],
        image: featured,
      },
    ],
    options: [{ id: `demo-opt-${i}`, name: "Title", values: ["Default"] }],
    tags: [collection],
    vendor: "VitaFresh",
    availableForSale: true,
    collectionHandles: [collection],
    category:
      DEMO_COLLECTIONS.find((c) => c.handle === collection)?.title ?? collection,
    rating,
    reviewCount: reviews,
    ingredients,
    nutritionFacts: null,
  };
}

export const DEMO_PRODUCTS: Product[] = [
  demoProduct(1, "multivitaminico-diario", "Multivitamínico Diario", "89000", "109000", "vitaminas", "photo-1584308666744-24d5c474f2ae", 4.8, 1243, "Vitamina A, C, D3, E, complejo B, zinc, selenio."),
  demoProduct(2, "proteina-vegetal-vainilla", "Proteína Vegetal · Vainilla", "129000", null, "proteina", "photo-1622484212850-eb596d769edc", 4.7, 856, "Proteína de arveja y arroz, 24g por porción."),
  demoProduct(3, "magnesio-noche", "Magnesio + Melatonina", "69000", "79000", "sueno", "photo-1607344645866-009c320b63e0", 4.9, 2104, "Bisglicinato de magnesio 300mg, melatonina 1mg."),
  demoProduct(4, "defensa-inmune-c-zinc", "Defensa Inmune · C + Zinc", "59000", null, "inmunidad", "photo-1626716493137-b67fe9501e76", 4.6, 977, "Vitamina C 1000mg, zinc 15mg, vitamina D3."),
  demoProduct(5, "energia-complejo-b", "Energía · Complejo B", "65000", null, "energia", "photo-1612392062798-2dccb3e9b3a8", 4.7, 612, "Complejo B completo, ginseng, rodiola."),
  demoProduct(6, "omega-3-puro", "Omega-3 Puro", "95000", "115000", "vitaminas", "photo-1577003833619-76bbd7f82948", 4.8, 1502, "EPA 600mg, DHA 400mg, aceite de pescado destilado."),
  demoProduct(7, "colageno-hidrolizado", "Colágeno Hidrolizado", "119000", null, "proteina", "photo-1612531386530-97286d97c2d2", 4.5, 433, "Colágeno tipo I y III, péptidos bioactivos, vitamina C."),
  demoProduct(8, "probiotico-flora", "Probiótico Flora 50B", "99000", null, "inmunidad", "photo-1550572017-edd951b55104", 4.6, 721, "50 billones UFC, 12 cepas, prebióticos."),
];
