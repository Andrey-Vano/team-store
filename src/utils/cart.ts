import type { CartItem } from "../types/cart";

export const addToCart = (
  cart: CartItem[],
  productId: number,
): CartItem[] => {
  const existingItem = cart.find((item) => item.productId === productId);

  if (!existingItem) {
    return [...cart, { productId, quantity: 1 }];
  }

  return cart.map((item) =>
    item.productId === productId
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
};

export const removeFromCart = (
  cart: CartItem[],
  productId: number,
): CartItem[] => cart.filter((item) => item.productId !== productId);
