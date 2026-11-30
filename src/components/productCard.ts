import { loadCart, saveCart } from "../storage/cartStorage.ts";
import type { Product } from "../types/product.types";
import { addToCart } from "../utils/cart.ts";
import { createElement } from "../utils/createElement.ts";
import { formatPrice, getDiscountedPrice } from "../utils/price.ts";

export const createProductCard = (product: Product): HTMLLIElement => {
  const productItem = document.createElement("li");
  const productArticle = document.createElement("article");

  const productImage = document.createElement("img");
  productImage.src = product.thumbnail;
  productImage.alt = product.title;
  productImage.loading = "lazy";

  const productTitle = document.createElement("h2");
  productTitle.textContent = product.title;

  const productCategory = document.createElement("p");
  productCategory.textContent = product.category;
  productCategory.className = "product-card__category";

  const productPrice = document.createElement("p");
  productPrice.className = "product-card__price";
  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );
  productPrice.textContent = formatPrice(discountedPrice);

  if (product.discountPercentage > 0) {
    productPrice.append(
      createElement("s", "product-card__old-price", formatPrice(product.price)),
    );
  }

  const addButton = createElement("button");
  addButton.textContent = "Add to cart";
  addButton.className = "product-card__button";
  addButton.type = "button";
  const addStatus = createElement("span", "visually-hidden");
  addStatus.setAttribute("aria-live", "polite");
  addButton.addEventListener("click", () => {
    saveCart(addToCart(loadCart(), product));
    addButton.textContent = "Add one more";
    addStatus.textContent = `${product.title} added to cart`;
  });

  productArticle.append(
    productImage,
    productTitle,
    productCategory,
    productPrice,
    addButton,
    addStatus,
  );

  productItem.append(productArticle);

  return productItem;
};
