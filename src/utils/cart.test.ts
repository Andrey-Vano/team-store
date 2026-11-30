import { describe, expect, it } from "vitest";
import type { Product } from "../types/product.types";
import {
  addToCart,
  calculateCartTotal,
  getCartCount,
  removeFromCart,
} from "./cart";

const productOne: Product = {
  id: 1,
  title: "Product 1",
  description: "First test product",
  category: "test",
  price: 10,
  thumbnail: "product-1.jpg",
  discountPercentage: 0,
};

const productTwo: Product = {
  id: 2,
  title: "Product 2",
  description: "Second test product",
  category: "test",
  price: 5,
  thumbnail: "product-2.jpg",
  discountPercentage: 0,
};

const productThree: Product = {
  id: 3,
  title: "Product 3",
  description: "Third test product",
  category: "test",
  price: 7,
  thumbnail: "product-3.jpg",
  discountPercentage: 0,
};

describe("addToCart", () => {
  it("adds a new product with quantity 1", () => {
    const result = addToCart([], productOne);

    expect(result).toEqual([{ product: productOne, quantity: 1 }]);
  });

  it("increments quantity when the product is already in the cart", () => {
    const cart = [{ product: productOne, quantity: 2 }];
    const result = addToCart(cart, productOne);

    expect(result).toEqual([{ product: productOne, quantity: 3 }]);
    expect(cart).toEqual([{ product: productOne, quantity: 2 }]);
  });

  it("adds a different product as a separate cart item", () => {
    const cart = [{ product: productOne, quantity: 2 }];
    const result = addToCart(cart, productTwo);

    expect(result).toEqual([
      { product: productOne, quantity: 2 },
      { product: productTwo, quantity: 1 },
    ]);
  });
});

describe("removeFromCart", () => {
  it("removes the item with the given product ID", () => {
    const cart = [
      { product: productOne, quantity: 2 },
      { product: productTwo, quantity: 1 },
      { product: productThree, quantity: 4 },
    ];

    const result = removeFromCart(cart, 2);

    expect(result).toEqual([
      { product: productOne, quantity: 2 },
      { product: productThree, quantity: 4 },
    ]);
  });

  it("keeps the cart unchanged when the product ID is not present", () => {
    const cart = [{ product: productOne, quantity: 2 }];

    const result = removeFromCart(cart, 99);

    expect(result).toEqual([{ product: productOne, quantity: 2 }]);
    expect(cart).toEqual([{ product: productOne, quantity: 2 }]);
  });
});

describe("calculateCartTotal", () => {
  it("returns 0 for an empty cart", () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it("multiplies the product price by its quantity", () => {
    const cart = [{ product: productOne, quantity: 3 }];

    expect(calculateCartTotal(cart)).toBe(30);
  });

  it("adds the costs of multiple products", () => {
    const cart = [
      { product: productOne, quantity: 2 },
      { product: productTwo, quantity: 1 },
    ];

    expect(calculateCartTotal(cart)).toBe(25);
  });

  it("uses the discounted price", () => {
    const cart = [
      { product: { ...productOne, discountPercentage: 10 }, quantity: 2 },
    ];

    expect(calculateCartTotal(cart)).toBe(18);
  });

  it('rounds the total to cents', () => {
    const cart = [
      { product: { ...productOne, price: 0.1 }, quantity: 1 },
      { product: { ...productTwo, price: 0.2 }, quantity: 1 },
    ]
    expect(calculateCartTotal(cart)).toBe(0.3)
  })

  it('applies the discount', () => {
    const cart = [
      { product: { ...productOne, price: 19.99, discountPercentage: 10 }, quantity: 1 },
    ]
    expect(calculateCartTotal(cart)).toBe(17.99)
  })
});

describe("getCartCount", () => {
  it("returns 0 for an empty cart", () => {
    expect(getCartCount([])).toBe(0);
  });

  it("adds up the quantities of all items", () => {
    const cart = [
      { product: productOne, quantity: 2 },
      { product: productTwo, quantity: 1 },
    ];

    expect(getCartCount(cart)).toBe(3);
  });
});
