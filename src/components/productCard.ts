import { loadCart, saveCart } from "../storage/cartStorage.ts";
import type { Product } from "../types/product.types";
import { addToCart } from "../utils/cart.ts";
import { createElement } from "../utils/createElement.ts";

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
  productPrice.textContent = `$${product.price}`;
  productPrice.className = "product-card__price";

  const addButton = createElement("button");
  addButton.textContent = "Add to cart";
  addButton.className = "product-card__button";
  addButton.type = "button";
  addButton.addEventListener("click", () => {
    saveCart(addToCart(loadCart(), product));
    addButton.textContent = "Add one more";
  });

  productArticle.append(
    productImage,
    productTitle,
    productCategory,
    productPrice,
    addButton,
  );

  productItem.append(productArticle);

  return productItem;
};
