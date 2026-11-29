import { createElement } from "../utils/createElement.ts";

export const createCartPage = (): HTMLElement => {
  const page = createElement("section", "cart");
  page.append(
    createElement("h1", "", "Cart"),
    createElement("p", "cart__empty", "Your cart is empty."),
  );

  return page;
};
