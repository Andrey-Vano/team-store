import { getProducts } from "../api/productsApi";

export const createProductCatalog = (): HTMLElement => {
  const catalog = document.createElement("section");
  catalog.setAttribute("aria-labelledby", "catalog-title");

  const heading = document.createElement("h1");
  heading.id = "catalog-title";
  heading.textContent = "Каталог товаров";

  const productsContainer = document.createElement("section");
  productsContainer.setAttribute("aria-label", "Список товаров");

  catalog.append(heading, productsContainer);

  void loadProducts(productsContainer);

  return catalog;
};

const loadProducts = async (container: HTMLElement): Promise<void> => {
  container.textContent = "Загружаем товары…";

  try {
    const products = await getProducts();

    if (products.length === 0) {
      container.textContent = "Товары не найдены.";
      return;
    }

    const productList = document.createElement("ul");

    products.forEach((product) => {
      const productItem = document.createElement("li");
      const productArticle = document.createElement("article");
      const productTitle = document.createElement("h4");
      productTitle.textContent = product.title;

      const productPrice = document.createElement("p");
      productPrice.textContent = `$${product.price}`;

      productArticle.append(productTitle, productPrice);
      productItem.append(productArticle);
      productList.append(productItem);
    });

    container.replaceChildren(productList);
  } catch {
    container.textContent = "Не удалось загрузить товары.";
  }
};
