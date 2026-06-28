"use server";

/**
 * Server Actions del carrito. Toda mutación de carrito pasa por aquí:
 * el token de Shopify nunca llega al cliente y el cartId vive en cookie httpOnly.
 */

import { cookies } from "next/headers";
import { commerce, isCommerceConfigured } from ".";
import type { Cart } from "./types";

const CART_COOKIE = "vf_cart_id";
const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 30, // 30 días
};

export interface CartActionResult {
  cart: Cart | null;
  error: string | null;
}

function fail(error: string): CartActionResult {
  return { cart: null, error };
}

const NOT_CONFIGURED =
  "La tienda aún no está conectada a Shopify. Configura las credenciales en .env.local (ver docs/SHOPIFY-SETUP.md).";

export async function getCartAction(): Promise<CartActionResult> {
  if (!isCommerceConfigured()) return { cart: null, error: null };
  const id = (await cookies()).get(CART_COOKIE)?.value;
  if (!id) return { cart: null, error: null };
  try {
    return { cart: await commerce.getCart(id), error: null };
  } catch {
    return { cart: null, error: null };
  }
}

export async function addToCartAction(
  merchandiseId: string,
  quantity = 1
): Promise<CartActionResult> {
  if (!isCommerceConfigured()) return fail(NOT_CONFIGURED);
  const store = await cookies();
  const id = store.get(CART_COOKIE)?.value;
  try {
    if (id) {
      try {
        const cart = await commerce.addToCart(id, [
          { merchandiseId, quantity },
        ]);
        return { cart, error: null };
      } catch {
        // cart expiró o es inválido: crear uno nuevo
      }
    }
    const cart = await commerce.createCart([{ merchandiseId, quantity }]);
    store.set(CART_COOKIE, cart.id, COOKIE_OPTS);
    return { cart, error: null };
  } catch (err) {
    return fail((err as Error).message);
  }
}

export async function updateLineAction(
  lineId: string,
  quantity: number
): Promise<CartActionResult> {
  if (!isCommerceConfigured()) return fail(NOT_CONFIGURED);
  const id = (await cookies()).get(CART_COOKIE)?.value;
  if (!id) return fail("No hay carrito activo.");
  try {
    const cart =
      quantity <= 0
        ? await commerce.removeFromCart(id, [lineId])
        : await commerce.updateCartLines(id, [{ id: lineId, quantity }]);
    return { cart, error: null };
  } catch (err) {
    return fail((err as Error).message);
  }
}

export async function removeLineAction(
  lineId: string
): Promise<CartActionResult> {
  if (!isCommerceConfigured()) return fail(NOT_CONFIGURED);
  const id = (await cookies()).get(CART_COOKIE)?.value;
  if (!id) return fail("No hay carrito activo.");
  try {
    const cart = await commerce.removeFromCart(id, [lineId]);
    return { cart, error: null };
  } catch (err) {
    return fail((err as Error).message);
  }
}
