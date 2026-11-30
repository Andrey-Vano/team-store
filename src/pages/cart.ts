import { loadCart, saveCart } from "../storage/cartStorage.ts";
import type { CartItem } from "../types/cart.types.ts";
import { calculateCartTotal, removeFromCart } from "../utils/cart.ts";
import { createElement } from "../utils/createElement.ts";
import { formatPrice, getDiscountedPrice } from "../utils/price.ts";

const createCartLine = (
  item: CartItem,
  onRemove: () => void,
): HTMLLIElement => {
  const { title, price, discountPercentage } = item.product;
  const discountedPrice = getDiscountedPrice(price, discountPercentage);
  const line = createElement("li", "cart__item");

  const removeButton = createElement("button", "cart__remove", "Remove");
  removeButton.type = "button";
  removeButton.addEventListener("click", onRemove);

  line.append(
    createElement("h2", "cart__title", title),
    createElement("p", "cart__price", formatPrice(discountedPrice)),
    createElement("p", "cart__quantity", `Quantity: ${item.quantity}`),
    createElement(
      "p",
      "cart__sum",
      formatPrice(discountedPrice * item.quantity),
    ),
    removeButton,
  );

  return line;
};

export const createCartPage = (): HTMLElement => {
  let cart = loadCart();

  const page = createElement("section", "cart");

  const render = (): void => {
    const title = createElement("h1", "", "Cart");

    if (cart.length === 0) {
      const link = createElement("a", "cart__link", "Go to catalog");
      link.href = "#catalog";

      page.replaceChildren(
        title,
        createElement("p", "cart__empty", "Your cart is empty."),
        createElement("p", "cart__total", "Total: $0.00"),
        link,
      );

      return;
    }

    const list = createElement("ul", "cart__list");

    cart.forEach((item) => {
      list.append(
        createCartLine(item, () => {
          cart = removeFromCart(cart, item.product.id);
          saveCart(cart);
          render();
        }),
      );
    });

    page.replaceChildren(
      title,
      list,
      createElement(
        "p",
        "cart__total",
        `Total: ${formatPrice(calculateCartTotal(cart))}`,
      ),
    );
  };

  render();

  return page;
};
