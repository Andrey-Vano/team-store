import { describe, expect, it } from "vitest";
import { getDiscountedPrice } from "./price.ts";

describe("getDiscountedPrice", () => {
  it("returns the original price when the discount is 0", () => {
    expect(getDiscountedPrice(100, 0)).toBe(100);
  });

  it("applies the discount", () => {
    expect(getDiscountedPrice(200, 25)).toBe(150);
  });

  it("rounds the result to cents", () => {
    expect(getDiscountedPrice(9.99, 12.96)).toBe(8.7);
  });
});
