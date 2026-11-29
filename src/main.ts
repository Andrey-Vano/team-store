import { createProductCatalog } from "./components/productCatalog";
import { createAboutPage } from "./pages/about";
import "./style.css";
import { createElement } from "./utils/createElement";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("#app not found");
}

const createNavLink = (href: string, text: string): HTMLAnchorElement =>
  createElement("a", { className: "nav-link", text, attributes: { href } });

const navLinks = [
  createNavLink("#about", "About"),
  createNavLink("#catalog", "Catalog"),
];

const header = createElement("header", { className: "site-header" }, [
  createElement("a", {
    className: "brand",
    text: "Team Store",
    attributes: { href: "#about" },
  }),
  createElement(
    "nav",
    { className: "main-nav", attributes: { "aria-label": "Main navigation" } },
    navLinks,
  ),
]);

const main = createElement("main");

const footer = createElement("footer", { className: "site-footer" }, [
  createElement("p", { text: "Team Store · Study project" }),
]);

app.replaceChildren(
  createElement("div", { className: "site-shell" }, [header, main, footer]),
);

const renderPage = (): void => {
  const isCatalog = window.location.hash === "#catalog";
  const activeHref = isCatalog ? "#catalog" : "#about";

  main.replaceChildren(isCatalog ? createProductCatalog() : createAboutPage());

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === activeHref;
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
