# VitaFresh — Configuración de Shopify

Pasos para conectar la landing a una tienda Shopify vía Storefront API.
Sin esto, el sitio funciona en **modo demo** (datos de `lib/commerce/demo.ts`) y
el carrito muestra un aviso en lugar de procesar compras.

## 1. Crear la app personalizada

1. Shopify Admin → **Settings → Apps and sales channels → Develop apps**.
2. Activar **Custom app development** (toggle único, requiere permisos de owner).
3. **Create an app** → nombre: `VitaFresh Storefront`.

## 2. Permisos de Storefront API

En la app → **Configuration → Storefront API** → habilitar:

- `unauthenticated_read_product_listings`
- `unauthenticated_read_product_inventory`
- `unauthenticated_read_checkouts`
- `unauthenticated_write_checkouts`

Guardar. Luego **API credentials → Install app**.

## 3. Copiar el token

En **API credentials** copia el **Storefront API access token**
(empieza por caracteres alfanuméricos; es público, va al cliente sin riesgo
porque solo tiene scopes `unauthenticated_*`).

> No confundir con el Admin API token (ese es secreto, NO se usa aquí).

## 4. Crear `.env.local`

Copia el ejemplo y rellena:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=tu-tienda.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=el_token_copiado
NEXT_PUBLIC_SHOPIFY_API_VERSION=2026-04
```

Reinicia el dev server (`npm run dev`) para que tome las variables.

## 5. Productos y colecciones

Las **categorías** de la landing salen de las **Collections** de Shopify.
Crea colecciones con handles consistentes para que los links funcionen:

| Handle sugerido | Título |
|-----------------|--------|
| `vitaminas`     | Vitaminas |
| `proteina`      | Proteína |
| `sueno`         | Sueño & Calma |
| `inmunidad`     | Inmunidad |
| `energia`       | Energía |

Para cada **producto**: título, descripción (HTML), imágenes, precio y al menos
una variante disponible. Asígnalo a una colección.

### Metafields opcionales (enriquecen la ficha)

Definir en **Settings → Custom data → Products**:

| Namespace.key            | Tipo            | Uso en la UI |
|--------------------------|-----------------|--------------|
| `custom.ingredients`     | Multi-line text | Panel de ingredientes |
| `custom.nutrition_facts` | Multi-line text | Tabla nutricional (formato `Etiqueta: valor` por línea) |
| `reviews.rating`         | Decimal / JSON  | Estrella de rating |
| `reviews.rating_count`   | Integer         | Número de reseñas |

Las queries ya los piden; si no existen, la UI simplemente los omite.

## 6. Verificar

1. `npm run dev`.
2. La home debe mostrar tus colecciones y productos reales (no los demo).
3. Agrega un producto al carrito → "Ir a pagar" debe redirigir al checkout
   hosted de tu tienda.

Si ves los productos demo, revisa que `.env.local` esté bien y el server
reiniciado. Errores de API se reportan como `CommerceRequestError`
(ver `lib/commerce/shopify/client.ts`).

## 7. Producción

Configura las mismas tres variables en el panel del host (Vercel/Netlify/etc.)
como variables de entorno del proyecto. Son `NEXT_PUBLIC_*` (expuestas al
cliente), lo cual es correcto para el Storefront token.
