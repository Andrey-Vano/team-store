import type { CartItem } from "../types/cart";

let cart: CartItem[] = [];

export const getCart = (): CartItem[] => cart;
