# Project submission — VanoKi

## Team

- **Candidate:** VanoKi
- **Teammate:** andreyb622

## Project

Team Store is a small client-side online shop. The About page introduces the
project and both team members, the catalog loads products from DummyJSON, and
visitors can add products to a browser-stored cart, remove them, and see the
total. The project uses TypeScript, Vite, plain DOM APIs, and Vitest.

## My contribution

I implemented the product catalog and its core shopping-cart logic:

- Added the initial About page layout and the product-catalog markup.
- Implemented the DummyJSON products API request and TypeScript types for its
  product response and product data used by the app.
- Built DOM-based product cards showing product images, titles, categories,
  prices, and an add-to-cart button; separated the card and catalog into
  components.
- Added catalog loading, empty-result, and API-error states, including retry.
- Implemented the cart operations in `src/utils/cart.ts`: adding a product,
  increasing its quantity when it is already present, removing a product, and
  calculating the total and item count.
- Added unit tests for adding and removing cart items, calculating totals,
  discounted prices, and counting quantities.
- Reviewed the cart total calculation and rounded the result to cents.

My teammate implemented the repository setup, CI and deployment, navigation,
cart persistence and page, and the displayed team contribution details. We
worked in a shared repository using branches and pull requests.

## Links

- **Deployed app:** https://andrey-vano.github.io/team-store/
- **Shared repository:** https://github.com/VanoKi/team-store
- **Task board:** https://github.com/users/VanoKi/projects/1/views/1
- **Interview recording (candidate: VanoKi):** _add the public recording link_

