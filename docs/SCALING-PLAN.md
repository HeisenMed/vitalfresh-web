# VitaFresh — Plan de Escalabilidad

La frontera `lib/commerce/provider.ts` permite independizarse de Shopify por
fases sin reescribir UI. Solo se cambia **la implementación** del provider.

## Resumen por fases

| Fase | Backend | Checkout | Pasarela | Trigger |
|------|---------|----------|----------|---------|
| **1 (actual)** | Shopify Storefront API | Shopify hosted | Shopify Payments | — |
| **2** | Backend propio + Shopify | Shopify hosted | Shopify Payments | Necesidad de lógica que Shopify no cubre |
| **3** | Backend propio completo | Propio | Stripe / MercadoPago | Volumen justifica pasarela propia |

## Fase 1 — MVP con Shopify (actual)

- **Backend**: Shopify Storefront API completo.
- **Checkout**: hosted (redirect a `checkoutUrl`).
- **Costo**: Shopify Starter ($5/mo) o Basic ($39/mo).
- **Meta**: validar mercado, primeras ventas, medir tracción por categoría.

**Métricas para pasar a Fase 2:**
- +500 órdenes/mes sostenidas.
- Margen para cubrir desarrollo ($2–5K/mes).
- Mercado principal identificado (Colombia / LATAM / global).

## Fase 2 — Backend híbrido

- **Trigger**: funcionalidad que Shopify no ofrece bien (suscripciones custom,
  bundles inteligentes, loyalty, CRM propio).
- **Acción**: crear `lib/commerce/custom/client.ts` que implemente
  `CommerceProvider`. Cambiar una línea en `lib/commerce/index.ts`:
  ```ts
  export const commerce: CommerceProvider = new CustomCommerceProvider();
  ```
- **Backend**: FastAPI (Python) o Node (Fastify). Hosting: Railway / Render.
- **Shopify**: queda solo para checkout y pagos (el carrito se crea contra
  Shopify justo antes de pagar, o se mantiene el checkout hosted).

## Fase 3 — Independización completa

- **Trigger**: el volumen justifica costos de pasarela propia y el mercado
  ganador está definido.
- **Pasarela**: Stripe (global) o MercadoPago (LATAM).
- **Checkout**: propio. Requiere PCI compliance → usar Stripe Elements / MP SDK
  (los datos de tarjeta nunca tocan nuestro servidor).
- **Backend**: inventario, órdenes, envíos, todo propio. Shopify se elimina.

## Cómo funciona la abstracción

```typescript
// lib/commerce/provider.ts — interfaz estable
export interface CommerceProvider {
  getProducts(params?): Promise<Paginated<Product>>;
  getProductByHandle(handle): Promise<Product | null>;
  getRelatedProducts(handle, limit?): Promise<Product[]>;
  getCollections(): Promise<Collection[]>;
  getCollectionByHandle(handle): Promise<Collection | null>;
  createCart(lines?): Promise<Cart>;
  getCart(cartId): Promise<Cart | null>;
  addToCart(cartId, lines): Promise<Cart>;
  updateCartLines(cartId, lines): Promise<Cart>;
  removeFromCart(cartId, lineIds): Promise<Cart>;
}
```

- Fase 1 → `shopify/client.ts` la implementa.
- Fase 2/3 → `custom/client.ts` la implementa con la misma firma.
- **Componentes de UI = idénticos en todas las fases.**

Checklist de migración (Fase N):
1. Implementar `CommerceProvider` en el nuevo módulo.
2. Mapear datos del nuevo backend → tipos genéricos de `types.ts`.
3. Cambiar el singleton en `index.ts`.
4. Ajustar `actions.ts` si cambia el modelo de checkout.
5. Cero cambios en `app/` y `components/`.

## Consideraciones regulatorias (suplementos)

- Disclaimers INVIMA/FDA en footer y fichas de producto (ya presentes).
- No hacer claims médicos en copy.
- Información nutricional/ingredientes visible en la ficha (panel firma).
- Política de devoluciones clara (garantía de 30 días comunicada).
