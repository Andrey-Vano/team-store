import { createElement } from "../utils/createElement.ts";

const TEAM = [
  {
    login: "andreyb622",
    contribution:
      "Repository setup, CI and deploy, hash navigation, cart storage and item count, Add to cart button and cart page.",
  },
  {
    login: "VanoKi",
    contribution:
      "About page layout, product catalog and cards, API request, data types and core cart logic with tests.",
  },
];

const createTeamCard = (login: string, contribution: string): HTMLElement => {
  const card = createElement("article", "team-card");
  const name = createElement("h3");
  const link = createElement("a", "team-card__link", login);
  link.href = `https://github.com/${login}`;
  name.append(link);
  card.append(name, createElement("p", "team-contribution", contribution));

  return card;
};

const createIntroSection = (): HTMLElement => {
  const section = createElement("section", "about-section");
  const title = createElement("h1", "", "About the store");
  title.id = "about-title";
  section.setAttribute("aria-labelledby", title.id);

  const catalogLink = createElement(
    "a",
    "about-section__link",
    "Go to catalog",
  );
  catalogLink.href = "#catalog";

  section.append(
    createElement("p", "eyebrow", "Team study project"),
    title,
    createElement(
      "p",
      "about-description",
      "We are building an online store for a study assignment. The catalog shows products from the DummyJSON API. You will be able to add them to the cart and see the total price.",
    ),
    catalogLink,
  );

  return section;
};

const createTeamSection = (): HTMLElement => {
  const section = createElement("section", "team-section");
  const heading = createElement("div", "section-heading");
  const title = createElement("h2", "", "Team");
  const grid = createElement("div", "team-grid");
  title.id = "team-title";
  section.setAttribute("aria-labelledby", title.id);

  heading.append(title);
  grid.append(
    ...TEAM.map(({ login, contribution }) =>
      createTeamCard(login, contribution),
    ),
  );
  section.append(heading, grid);

  return section;
};

export const createAboutPage = (): HTMLElement => {
  const page = createElement("div");
  page.append(createIntroSection(), createTeamSection());

  return page;
};
