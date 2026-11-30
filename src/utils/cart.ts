import type { CartItem } from "../types/cart.types";
import type { Product } from "../types/product.types";
import { getDiscountedPrice } from "./price.ts";

export const addToCart = (cart: CartItem[], product: Product): CartItem[] => {
  const existingItem = cart.find((item) => item.product.id === product.id);

  if (!existingItem) {
    return [...cart, { product, quantity: 1 }];
  }

  return cart.map((item) =>
    item.product.id === product.id
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
};

export const removeFromCart = (
  cart: CartItem[],
  productId: number,
): CartItem[] => cart.filter((item) => item.product.id !== productId);

export const calculateCartTotal = (cart: CartItem[]): number => {
  const total = cart.reduce((sum, { product, quantity }) => {
    const price = getDiscountedPrice(product.price, product.discountPercentage);

    return sum + price * quantity;
  }, 0);

  return Math.round(total * 100) / 100;
};

export const getCartCount = (cart: CartItem[]): number =>
  cart.reduce((total, item) => total + item.quantity, 0);
