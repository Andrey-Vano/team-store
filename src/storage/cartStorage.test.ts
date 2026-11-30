import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Product } from "../types/product";
import { loadCart, saveCart } from "./cartStorage.ts";

const product: Product = {
  id: 1,
  title: "title",
  description: "desc",
  category: "cat",
  price: 111,
  thumbnail: "thumbnail",
};

const item = { product, quantity: 2 };

const createStorage = () => {
  const data = new Map<string, string>();

  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
};

beforeEach(() => {
  vi.stubGlobal("localStorage", createStorage());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("cartStorage", () => {
  it("returns an empty cart when nothing is saved", () => {
    expect(loadCart()).toEqual([]);
  });

  it("loads the saved cart", () => {
    saveCart([item]);
    expect(loadCart()).toEqual([item]);
  });

  it("returns an empty cart for broken JSON", () => {
    localStorage.setItem("team-store:cart", "{ooops");
    expect(loadCart()).toEqual([item]);
  });

  it("skips invalid items", () => {
    localStorage.setItem(
      "team-store:cart",
      JSON.stringify([item, null, { ...item, quanity: 0 }]),
    );

    expect(loadCart()).toEqual([item]);
  });
});
