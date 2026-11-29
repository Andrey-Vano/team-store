import { createElement } from "../utils/createElement";

const createTeamCard = (name: string): HTMLElement =>
  createElement("article", { className: "team-card" }, [
    createElement("h3", { text: name }),
    createElement("p", {
      className: "team-contribution",
      text: "Contribution: to be added.",
    }),
  ]);

const createIntroSection = (): HTMLElement =>
  createElement(
    "section",
    {
      className: "about-section",
      attributes: { "aria-labelledby": "about-title" },
    },
    [
      createElement("p", { className: "eyebrow", text: "Team study project" }),
      createElement("h1", {
        text: "About the store",
        attributes: { id: "about-title" },
      }),
      createElement("p", {
        className: "about-description",
        text: "We are building an online store for a study assignment. The catalog shows products from the DummyJSON API. You will be able to add them to the cart and see the total price.",
      }),
    ],
  );

const createTeamSection = (): HTMLElement =>
  createElement(
    "section",
    {
      className: "team-section",
      attributes: { "aria-labelledby": "team-title" },
    },
    [
      createElement("div", { className: "section-heading" }, [
        createElement("h2", {
          text: "Team",
          attributes: { id: "team-title" },
        }),
      ]),
      createElement("div", { className: "team-grid" }, [
        createTeamCard("andreyb622"),
        createTeamCard("VanoKi"),
      ]),
    ],
  );

export const createAboutPage = (): HTMLElement =>
  createElement("div", {}, [createIntroSection(), createTeamSection()]);
