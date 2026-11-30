import { getProducts } from "../api/productsApi";
import { createElement } from "../utils/createElement.ts";
import { createProductCard } from "./productCard";

export const createProductCatalog = (): HTMLElement => {
  const catalog = document.createElement("section");
  catalog.setAttribute("aria-labelledby", "catalog-title");

  const heading = document.createElement("h1");
  heading.id = "catalog-title";
  heading.textContent = "Product catalog";

  const productsContainer = document.createElement("section");
  productsContainer.setAttribute("aria-label", "Product list");

  catalog.append(heading, productsContainer);

  void loadProducts(productsContainer);

  return catalog;
};

const loadProducts = async (container: HTMLElement): Promise<void> => {
  container.textContent = "Loading products…";

  try {
    const products = await getProducts();

    if (products.length === 0) {
      container.textContent = "No products found.";
      return;
    }

    const productList = document.createElement("ul");
    products.forEach((product) => {
      productList.append(createProductCard(product));
    });

    container.replaceChildren(productList);
  } catch {
    const retryButton = createElement("button", "catalog__retry", "Retry");
    retryButton.type = "button";
    retryButton.addEventListener("click", () => {
      void loadProducts(container);
    });

    container.replaceChildren(
      createElement("p", "", "Failed to load products."),
      retryButton,
    );
  }
};
