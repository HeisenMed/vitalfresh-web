"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useTransition,
} from "react";
import {
  addToCartAction,
  getCartAction,
  removeLineAction,
  updateLineAction,
} from "@/lib/commerce/actions";
import type { Cart } from "@/lib/commerce/types";

interface CartContextValue {
  cart: Cart | null;
  isOpen: boolean;
  pending: boolean;
  error: string | null;
  totalQuantity: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  clearError: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // Hidratar carrito existente al montar.
  useEffect(() => {
    getCartAction().then((res) => {
      if (res.cart) setCart(res.cart);
    });
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const clearError = useCallback(() => setError(null), []);

  const run = useCallback(
    (
      action: () => Promise<{ cart: Cart | null; error: string | null }>,
      { open = false }: { open?: boolean } = {}
    ) =>
      new Promise<void>((resolve) => {
        startTransition(async () => {
          const res = await action();
          if (res.error) {
            setError(res.error);
          } else {
            setError(null);
            if (res.cart) setCart(res.cart);
          }
          // Abrir el drawer aunque haya error, para que el aviso sea visible.
          if (open) setIsOpen(true);
          resolve();
        });
      }),
    []
  );

  const addItem = useCallback(
    (merchandiseId: string, quantity = 1) =>
      run(() => addToCartAction(merchandiseId, quantity), { open: true }),
    [run]
  );

  const updateItem = useCallback(
    (lineId: string, quantity: number) =>
      run(() => updateLineAction(lineId, quantity)),
    [run]
  );

  const removeItem = useCallback(
    (lineId: string) => run(() => removeLineAction(lineId)),
    [run]
  );

  const value: CartContextValue = {
    cart,
    isOpen,
    pending,
    error,
    totalQuantity: cart?.totalQuantity ?? 0,
    openCart,
    closeCart,
    addItem,
    updateItem,
    removeItem,
    clearError,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
