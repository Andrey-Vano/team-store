import type { CartItem } from "../types/cart.types.ts";

export const CART_KEY = "team-store:cart";

const isCartItem = (value: unknown): value is CartItem => {
  const item = value as Partial<CartItem> | null;

  return (
    typeof item?.product?.id === "number" &&
    typeof item.product.title === "string" &&
    typeof item.product.price === "number" &&
    typeof item.product.thumbnail === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    typeof item.product.discountPercentage === "number" &&
    item.quantity >= 1
  );
};

export const loadCart = (): CartItem[] => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(CART_KEY) ?? "[]");

    return Array.isArray(data) ? data.filter((item) => isCartItem(item)) : [];
  } catch {
    return [];
  }
};

export const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};
