import { createElement } from "../utils/createElement.ts";

const createTeamCard = (name: string): HTMLElement => {
  const card = createElement("article", "team-card");
  card.append(
    createElement("h3", "", name),
    createElement("p", "team-contribution", "Contribution: to be added."),
  );

  return card;
};

const createIntroSection = (): HTMLElement => {
  const section = createElement("section", "about-section");
  const title = createElement("h1", "", "About the store");
  title.id = "about-title";
  section.setAttribute("aria-labelledby", title.id);

  section.append(
    createElement("p", "eyebrow", "Team study project"),
    title,
    createElement(
      "p",
      "about-description",
      "We are building an online store for a study assignment. The catalog shows products from the DummyJSON API. You will be able to add them to the cart and see the total price.",
    ),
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
  grid.append(createTeamCard("andreyb622"), createTeamCard("VanoKi"));
  section.append(heading, grid);

  return section;
};

export const createAboutPage = (): HTMLElement => {
  const page = createElement("div");
  page.append(createIntroSection(), createTeamSection());

  return page;
};
