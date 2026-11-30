import type { Product } from "../types/product.types";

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

  const productPrice = document.createElement("p");
  productPrice.textContent = `$${product.price}`;

  productArticle.append(
    productImage,
    productTitle,
    productCategory,
    productPrice,
  );
  productItem.append(productArticle);

  return productItem;
};
