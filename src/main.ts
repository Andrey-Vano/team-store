import { createProductCatalog } from "./components/productCatalog.ts";
import { createAboutPage } from "./pages/about.ts";
import { createCartPage } from "./pages/cart.ts";
import { loadCart } from "./storage/cartStorage.ts";
import "./style.css";
import { getCartCount } from "./utils/cart.ts";
import { createElement } from "./utils/createElement.ts";

const PAGES = [
  { hash: "#about", title: "About", create: createAboutPage },
  { hash: "#catalog", title: "Catalog", create: createProductCatalog },
  { hash: "#cart", title: "Cart", create: createCartPage },
];

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("#app not found");
}

const createLink = (
  className: string,
  text: string,
  href: string,
): HTMLAnchorElement => {
  const link = createElement("a", className, text);
  link.href = href;

  return link;
};

const navLinks = PAGES.map(({ hash, title }) =>
  createLink("nav-link", title, hash),
);

const header = createElement("header", "site-header");
const nav = createElement("nav", "main-nav");
const main = createElement("main");
const footer = createElement("footer", "site-footer");
const shell = createElement("div", "site-shell");

nav.setAttribute("aria-label", "Main navigation");
nav.append(...navLinks);
header.append(createLink("brand", "Team Store", "#about"), nav);
footer.append(createElement("p", "", "Team Store · Study project"));
shell.append(header, main, footer);
app.replaceChildren(shell);

const cartCount = createElement("span", "nav-link__count");
const updateCartCount = (): void => {
  cartCount.textContent = `(${getCartCount(loadCart())})`;
};

navLinks
  .find((link) => link.getAttribute("href") === "#cart")
  ?.append(cartCount);

// Clicks bubble up to main after the button handler has saved the cart.
main.addEventListener("click", updateCartCount);
updateCartCount();

const renderPage = (): void => {
  const page =
    PAGES.find(({ hash }) => hash === window.location.hash) ?? PAGES[0];

  main.replaceChildren(page.create());

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === page.hash;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

window.addEventListener("hashchange", renderPage);
renderPage();
