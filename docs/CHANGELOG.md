# VitaFresh — Changelog

Log de cambios importantes. Formato: `## [YYYY-MM-DD] — Descripción` + qué / por qué.

## [2026-06-24] — Paso 1: Scaffold Next.js 15 + config

**Qué:**
- Scaffold manual de Next.js 15 (App Router) sobre el directorio existente (no se usó `create-next-app` por carpeta no vacía: `logo.png`, `.agents/`, `docs/`).
- `package.json` con scripts (`dev`/`build`/`start`/`lint`/`typecheck`) y dependencias: next 15, react 18.3, @shopify/hydrogen-react 2026.4, framer-motion 12, graphql 17.
- `tsconfig.json` con `strict` y path alias `@/* → ./*` (sin `baseUrl`, deprecado en TS moderno).
- `next.config.ts`: `remotePatterns` para `cdn.shopify.com` / `*.myshopify.com` / Unsplash (placeholders), formatos AVIF/WebP, `optimizePackageImports`.
- Tailwind CSS 4 CSS-first: `postcss.config.mjs` (`@tailwindcss/postcss`) + `app/globals.css` con `@theme` y todos los tokens de marca.
- Tipografía vía `next/font/google`: Plus Jakarta Sans (display), DM Sans (body), JetBrains Mono (datos/firma).
- `app/layout.tsx` con metadata + Open Graph + viewport `themeColor`.
- `global.d.ts` (declaración ambiente para imports de CSS), `.gitignore`, `.env.local.example` (3 vars Shopify).

**Por qué:**
- Base headless escalable antes de tocar comercio o UI.
- Dirección estética **"Clinical Fresh"**; elemento firma = panel "Supplement Facts" (reglas negras + datos en monospace), derivado del packaging real de suplementos. Radios NO uniformes y `prefers-reduced-motion` respetado desde el día 1 (anti-AI-slop + a11y).

**Verificación:** `next build` pasa (4 rutas estáticas, First Load JS ~103 kB). `tsc --noEmit` limpio.

## [2026-06-24] — Paso 2: Capa de comercio (lib/commerce/)

**Qué:**
- `types.ts` — tipos genéricos: `Product`, `ProductVariant`, `Collection`, `Cart`, `CartItem`, `Money`, `Paginated<T>`, `ProductsQuery`. Incluye `ingredients`/`nutritionFacts`/`rating` para la firma de marca.
- `provider.ts` — interfaz `CommerceProvider` (catálogo + carrito completo: get/add/update/remove).
- `shopify/queries.ts` — fragments + queries + mutations (Cart API, NO Checkout legacy). API 2026-04.
- `shopify/types.ts` — formas crudas de respuesta Shopify.
- `shopify/transforms.ts` — normalización Shopify → tipos genéricos (incl. parseo de metafields de rating en JSON).
- `shopify/client.ts` — `ShopifyCommerceProvider` con `shopifyFetch` (caché Next `revalidate` 10min para catálogo, `no-store` para carrito) y errores tipados (`CommerceConfigError`/`CommerceRequestError`).
- `index.ts` — singleton `commerce` + `isCommerceConfigured()`. Único punto de import para componentes.
- `demo.ts` — dataset fallback (5 colecciones, 8 productos) solo cuando faltan credenciales, para ver el diseño en dev.
- `lib/format.ts` — `formatMoney` (Intl, COP sin decimales) + `discountPercent`.

**Por qué:**
- Independencia de backend: cambiar de Shopify a backend propio = reimplementar el provider; componentes intactos (Fase 2/3 del plan de escalabilidad).
- Fallback demo evita pantallas vacías y permite avanzar el diseño sin tienda Shopify aún configurada.

**Verificación:** `tsc --noEmit` limpio.

**Siguiente paso → Paso 3:** Layout global (Navbar sticky + Footer + CartProvider).

## [2026-06-24] — Paso 3: Layout global (Navbar + Footer + Cart)

**Qué:**
- `lib/commerce/actions.ts` — Server Actions del carrito (`getCart`/`addToCart`/`updateLine`/`removeLine`). `cartId` en cookie httpOnly; token nunca toca el cliente. Errores devueltos como `{cart, error}`, sin throw al cliente.
- `components/cart/CartProvider.tsx` — Context cliente con `useTransition`; hidrata carrito al montar, expone `addItem/updateItem/removeItem`, `isOpen`, `pending`, `error`, `totalQuantity`.
- `components/cart/CartDrawer.tsx` — slide-over (framer-motion), steppers de cantidad, subtotal, botón "Ir a pagar" → `cart.checkoutUrl` (checkout hosted). Escape para cerrar, scroll-lock, estado vacío y de error.
- `components/Navbar.tsx` — sticky con barra de anuncio mono, logo, links + categorías, badge de carrito animado (respeta `prefers-reduced-motion`), menú mobile.
- `components/Footer.tsx` — 3 columnas de links, redes, y disclaimer regulatorio INVIMA/FDA.
- `components/ShopifyImage.tsx` — wrapper next/image (blur placeholder, fallback de alt, estado sin imagen).
- `public/logo.png` (copiado desde raíz) y `app/layout.tsx` envuelto en `CartProvider` con Navbar/CartDrawer/Footer.

**Por qué:**
- Carrito server-action + cookie = seguro y SSR-friendly; degrada con mensaje claro si Shopify no está configurado.
- El checkout va por redirect a Shopify: el usuario nunca maneja pagos en el frontend (PCI sin esfuerzo).

**Verificación:** `next build` pasa.

**Siguiente paso → Paso 4:** Hero + secciones de la landing.

## [2026-06-24] — Paso 4: Hero + secciones de landing

**Qué:**
- `lib/commerce/data.ts` — helpers de lectura para RSC con fallback demo resiliente (collections, featured, products, byHandle, related).
- `components/ui/Reveal.tsx` + `SectionHeading.tsx` — primitivos de animación scroll y encabezados consistentes.
- `components/ProductCard.tsx` (client, quick-add) y `CategoryCard.tsx` (radios asimétricos alternados).
- Secciones: `Hero` (firma = panel Supplement Facts flotante, secuencia de carga escalonada), `CategoryGrid`, `FeaturedProducts`, `SocialProof` (contadores + 3 testimonios), `WhyVitaFresh` (4 pilares con íconos), `Newsletter` (form con validación).
- `app/page.tsx` — RSC que compone las 6 secciones; fetch paralelo de collections + featured.

**Por qué:**
- Hero NO centrado, con elemento firma derivado del packaging real (anti-AI-slop); resto disciplinado.
- Toda la data por RSC; client components solo donde hay interacción (cards, newsletter, reveals).

**Verificación:** `next build` pasa (home 155 kB First Load JS).

**Siguiente paso → Paso 5:** Catálogo `/productos` con filtros + skeletons.

## [2026-06-24] — Paso 5: Catálogo con filtros

**Qué:**
- `lib/catalog.ts` — opciones de orden (URL en español) + `resolveSort` → sortKey/reverse de Shopify.
- `components/catalog/CatalogControls.tsx` — `CatalogSidebar` (desktop) + `CatalogToolbar` (orden + sheet mobile animado); estado por URL (`?coleccion=&orden=`).
- `components/ProductCardSkeleton.tsx` — skeletons de card y grid.
- `app/productos/page.tsx` — RSC con `generateMetadata` dinámica por colección, breadcrumb, grid responsive, estado vacío.
- `app/productos/loading.tsx` — skeleton de página.

**Por qué:** filtros URL-driven = compartibles, SSR-friendly y sin estado cliente duplicado. Render dinámico (`ƒ`).

**Verificación:** `next build` pasa (`/productos` dynamic, 156 kB).

**Siguiente paso → Paso 6:** Página de producto `/productos/[handle]`.

## [2026-06-24] — Paso 6: Página de producto + Paso 7: carrito/checkout

**Qué (Paso 6):**
- `components/product/ProductGallery.tsx` — galería con thumbnails (sticky en desktop).
- `components/product/ProductPurchase.tsx` — selectores de variante, cantidad, add-to-cart y **barra sticky en mobile**.
- `components/product/SupplementFacts.tsx` — panel firma con ingredientes + tabla nutricional (parseo por líneas).
- `components/sections/RelatedProducts.tsx`.
- `app/productos/[handle]/` — `page.tsx` (RSC, `generateMetadata` + Open Graph con imagen, `notFound()`), `loading.tsx`, `not-found.tsx`.

**Qué (Paso 7 — flujo de carrito/checkout):**
- Flujo completo ya operativo: `ProductCard`/`ProductPurchase` → `addItem` → Server Action (`cartCreate`/`cartLinesAdd`) → `CartDrawer` se abre → "Ir a pagar" → `cart.checkoutUrl` (checkout hosted de Shopify). El usuario nunca maneja pagos en el frontend.
- Ajuste: el drawer ahora se abre también ante error para mostrar el aviso (ej. Shopify no configurado).

**Fix de infraestructura:**
- Removido `experimental.optimizePackageImports` — partía mal los chunks de framer-motion v12 y rompía `next start` en runtime (`Cannot find module vendor-chunks/motion-dom.js`). Tras quitarlo + rebuild limpio, todas las rutas responden 200.

**Verificación:** `next build` OK. Smoke test con `next start`: `/`, `/productos`, `/productos/[handle]` → 200, contenido real renderizado (hero, panel firma, ingredientes, OG title), 0 errores en logs.

**Nota:** el carrito requiere credenciales Shopify; en modo demo muestra aviso claro (no simula compras, por diseño).

**Siguiente paso → Paso 8:** docs/ (ARCHITECTURE, SHOPIFY-SETUP, SCALING-PLAN).

## [2026-06-24] — Paso 8: Documentación

**Qué:**
- `docs/ARCHITECTURE.md` — diagrama de capas actualizado al código real, regla de la abstracción, flujos (catálogo, checkout), tabla de decisiones, identidad visual.
- `docs/SHOPIFY-SETUP.md` — pasos de la custom app, scopes, token, `.env.local`, colecciones/handles, metafields opcionales, verificación y producción.
- `docs/SCALING-PLAN.md` — roadmap Fase 1→3, interfaz del provider, checklist de migración, notas regulatorias.
- Eliminados duplicados pre-sembrados `vitafresh-architecture.md` y `vitafresh-scaling-plan.md` (contenido canonizado en los nuevos).

**Verificación:** docs/ contiene exactamente CHANGELOG, ARCHITECTURE, SHOPIFY-SETUP, SCALING-PLAN.

**Siguiente paso → Paso 9:** Revisión final (responsive, a11y, performance).

## [2026-06-24] — Paso 9: Revisión final

**Qué:**
- A11y: añadido skip-link "Saltar al contenido" en `layout.tsx` (`#contenido`). Verificados focus rings globales, landmarks (`header/nav/main/footer`), `alt` en imágenes, `aria-*` en carrito/filtros/stepper, `prefers-reduced-motion` respetado en todas las animaciones.
- Resiliencia de imágenes: `ShopifyImage` ahora degrada a placeholder de marca con `onError` (cubre imágenes demo inválidas y 404 reales de Shopify). Corregido un seed demo malformado.
- Responsive verificado por breakpoints en hero, grids (2→3→4 cols), navbar (menú mobile), filtros (sidebar→sheet), barra de compra sticky mobile.

**Verificación:** `tsc --noEmit` limpio; `next build` OK; `next start` smoke test: `/`, `/productos`, `/productos?coleccion=…`, `/productos/[handle]` y 404 → render correcto, 0 errores en logs. First Load JS: home 156 kB, catálogo 157 kB, producto 154 kB.

**Limitaciones conocidas:**
- 404 de producto inexistente renderiza la UI correcta pero responde HTTP 200 (streaming de Next con `notFound()` en ruta dinámica). Pendiente menor de SEO.
- Imágenes demo dependen de IDs de Unsplash; las reales vienen de Shopify. El sandbox bloquea Unsplash, así que no se verificaron visualmente desde aquí.
- Construir dentro de OneDrive puede dejar `.next` inconsistente entre `build` y `start` (bloqueo de archivos por sync); reintentar build limpio lo resuelve.

**Estado:** Pasos 1–9 completos. Landing funcional en modo demo; conectar Shopify con `docs/SHOPIFY-SETUP.md` para datos y checkout reales.

## [2026-06-24] — Ajuste: logo transparente + más grande

**Qué:**
- Removido el fondo blanco del logo de verdad (opción a): `scripts/remove-logo-bg.mjs` (sharp) genera `public/logo.png` RGBA con alpha. Umbral con feather (225–245) para evitar halo; verificado sobre verde oscuro sin fringe. Luego `.trim()` recorta el margen transparente → 1536×1024 → **1194×571** (aspect 2.09). `logo.png` de la raíz queda como original intacto.
- Tamaño aumentado: Navbar `w-32 sm:w-36` (128/144px ≥120) y Footer `w-28 sm:w-32` (112/128px ≥100), con `width/height` intrínsecos actualizados (1194×571) para evitar layout shift. No se necesitó `mix-blend-mode` al haber transparencia real.
- `sharp` añadido como devDependency (utilidad de procesamiento del logo).

**Verificación:** `next build` OK. Logo inspeccionado: fondo transparente, arte intacto, sin halo.
