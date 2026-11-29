import { describe, expect, it } from "vitest";
import { addToCart, removeFromCart } from "./cart";

describe("addToCart", () => {
  it("adds a new product with quantity 1", () => {
    const result = addToCart([], 1);

    expect(result).toEqual([{ productId: 1, quantity: 1 }]);
  });

  it("increments quantity when the product is already in the cart", () => {
    const cart = [{ productId: 1, quantity: 2 }];
    const result = addToCart(cart, 1);

    expect(result).toEqual([{ productId: 1, quantity: 3 }]);
    expect(cart).toEqual([{ productId: 1, quantity: 2 }]);
  });

  it("adds a different product as a separate cart item", () => {
    const cart = [{ productId: 1, quantity: 2 }];
    const result = addToCart(cart, 2);

    expect(result).toEqual([
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ]);
  });
});

describe("removeFromCart", () => {
  it("removes the item with the given product ID", () => {
    const cart = [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
      { productId: 3, quantity: 4 },
    ];

    const result = removeFromCart(cart, 2);

    expect(result).toEqual([
      { productId: 1, quantity: 2 },
      { productId: 3, quantity: 4 },
    ]);
  });

  it("keeps the cart unchanged when the product ID is not present", () => {
    const cart = [{ productId: 1, quantity: 2 }];

    const result = removeFromCart(cart, 99);

    expect(result).toEqual([{ productId: 1, quantity: 2 }]);
    expect(cart).toEqual([{ productId: 1, quantity: 2 }]);
  });
});
