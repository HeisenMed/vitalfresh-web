# VitaFresh — Arquitectura

Landing ecommerce headless. Next.js 15 (App Router, RSC) sobre Shopify como
backend de comercio, con una capa de abstracción que permite sustituir Shopify
sin tocar componentes.

## Diagrama de capas

```
┌──────────────────────────────────────────────────────────────┐
│  FRONTEND — Next.js 15 App Router                              │
│                                                                │
│  app/                         components/                      │
│  ├─ layout.tsx (CartProvider) ├─ Navbar / Footer               │
│  ├─ page.tsx (home)           ├─ sections/ (Hero, Categorías…) │
│  ├─ productos/                ├─ ProductCard / CategoryCard    │
│  │   ├─ page.tsx (catálogo)   ├─ product/ (Gallery, Purchase,  │
│  │   └─ [handle]/page.tsx     │            SupplementFacts)    │
│  │                            ├─ catalog/ (CatalogControls)    │
│  │   loading.tsx + not-found  └─ cart/ (Provider, Drawer)      │
│                                                                │
│  Server Components = data fetching   Client = solo interacción │
├──────────────────────────────────────────────────────────────┤
│  lib/commerce/ — ABSTRACCIÓN (la frontera que da independencia)│
│                                                                │
│  types.ts      → Product, Collection, Cart, Money, Paginated   │
│  provider.ts   → interfaz CommerceProvider (NUNCA cambia)      │
│  index.ts      → singleton `commerce` + isCommerceConfigured() │
│  data.ts       → helpers RSC con fallback demo                 │
│  actions.ts    → Server Actions del carrito (cookie httpOnly)  │
│  demo.ts       → dataset fallback (dev sin Shopify)            │
│  shopify/                                                      │
│    ├─ client.ts     → ShopifyCommerceProvider (implementa ↑)   │
│    ├─ queries.ts    → queries/mutations GraphQL                │
│    ├─ transforms.ts → Shopify → tipos genéricos                │
│    └─ types.ts      → formas crudas de Shopify                 │
├──────────────────────────────────────────────────────────────┤
│  SHOPIFY — Storefront API (GraphQL 2026-04)                    │
│  ├─ Products & Collections (lectura, caché Next 10 min)        │
│  ├─ Cart API (cartCreate / cartLinesAdd / Update / Remove)     │
│  └─ Checkout hosted (redirect a checkoutUrl)                   │
└──────────────────────────────────────────────────────────────┘
```

## Regla de oro de la abstracción

Los componentes y páginas **solo** importan desde `@/lib/commerce` (tipos
genéricos + `commerce` + `data.ts`). Nunca importan de `shopify/`. Por eso un
cambio de backend = reimplementar `CommerceProvider`, cero refactor de UI.

```
componentes ──► lib/commerce (tipos genéricos)
                     │
                     ▼
              CommerceProvider  ◄── shopify/client.ts  (Fase 1)
                                ◄── custom/client.ts   (Fase 2/3)
```

## Flujo de datos de catálogo

```
Shopify Admin (productos/colecciones)
  → Storefront API (GraphQL)
  → data.ts (Server Component, caché revalidate 10 min)
  → transforms.ts normaliza a tipos internos
  → ProductCard/Gallery reciben Product genérico
  → Render con datos en tiempo real
```

Si faltan credenciales o falla la API, `data.ts` degrada a `demo.ts` para que
la UI nunca quede vacía en desarrollo.

## Flujo de checkout (sin manejar pagos en frontend)

```
addItem(variantId, qty)
  → Server Action addToCartAction (token server-side, cartId en cookie httpOnly)
  → cartCreate (si no hay cart) | cartLinesAdd
  → CartDrawer se abre con el carrito normalizado
  → "Ir a pagar" → cart.checkoutUrl
  → Checkout hosted de Shopify (pago, fraude, orden, PCI)
```

## Decisiones técnicas

| Decisión | Elección | Razón |
|----------|----------|-------|
| Framework | Next.js 15 RSC | SEO + performance; data en server, JS mínimo al cliente |
| No Hydrogen | Next.js puro | Flexibilidad para independización futura del backend |
| Styling | Tailwind 4 (CSS-first `@theme`) | Tokens de marca centralizados, sin CSS-in-JS |
| Estado carrito | React Context + Server Actions | Suficiente; token nunca toca el cliente |
| cartId | Cookie httpOnly | Seguro y legible en SSR |
| Imágenes | next/image + Shopify CDN | Ya optimizadas en origen; wrapper `ShopifyImage` |
| Checkout | Redirect hosted | PCI compliance sin esfuerzo |
| Animación | Framer Motion | Micro-interacciones; respeta `prefers-reduced-motion` |

> Nota: `experimental.optimizePackageImports` se retiró por romper los chunks de
> framer-motion v12 en runtime (`next start`). No reintroducir sin verificar.

## Identidad visual

- Dirección: **"Clinical Fresh"**. Tokens en `app/globals.css` (`@theme`).
- Tipografía: Plus Jakarta Sans (display), DM Sans (body), JetBrains Mono (datos).
- **Elemento firma**: panel "Supplement Facts" (reglas negras + datos mono),
  derivado del packaging real. Recurre en hero, badges, ingredientes, estados.
- Radios deliberadamente NO uniformes; `prefers-reduced-motion` respetado.

## Variables de entorno

```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=tu-tienda.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=...
NEXT_PUBLIC_SHOPIFY_API_VERSION=2026-04
```

Ver [SHOPIFY-SETUP.md](./SHOPIFY-SETUP.md) para obtenerlas y
[SCALING-PLAN.md](./SCALING-PLAN.md) para el roadmap de independización.
