# Team Store

A small online store built as a team study project. It shows products from the
[DummyJSON API](https://dummyjson.com/docs/products) and keeps a shopping cart in the browser.

## Links

- [Live demo](https://andrey-vano.github.io/team-store/)
- [Task board](https://github.com/users/VanoKi/projects/1/views/1)
- [Task requirements](https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/README.md)

## Features

- About page with the team and contributions
- Product catalog with loading, empty and error states
- Discounted prices
- Cart: add and remove products, item counter, total price
- Cart is saved in `localStorage`

## Stack

TypeScript, Vite, Vitest, plain DOM and CSS. GitHub Actions and GitHub Pages for CI and deploy.

## Getting started

Requires Node.js 22.

```bash
npm ci
npm run dev
```

## Commands

- `npm run dev`: start the dev server
- `npm test`: run unit tests
- `npm run build`: type-check and build to `dist`
- `npm run preview`: preview the production build

## Team

- [andreyb622](https://github.com/andreyb622): repository setup, CI and deploy, hash navigation,
  cart storage and item count, Add to cart button, cart page, discounted prices, README
- [VanoKi](https://github.com/VanoKi): About page layout, product catalog and cards, API request,
  data types, core cart logic with tests
