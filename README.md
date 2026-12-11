# MARIO Fast Food

A React and Vite restaurant demo with a homepage carousel, menu, promotions, contact details, and a shopping cart. The menu uses bundled sample data, and the cart and delivery addresses are saved in the current browser.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run lint` to check the source.

## Project structure

- `src/pages/` contains the Home, Menu, Promotions, Contact, and Cart pages.
- `src/components/` holds shared UI including navigation, the product dialog, and delivery address controls.
- `src/data/` and `src/assets/` contain the restaurant demo catalog and food photos.
- `src/store/` contains the Redux state and browser storage for the cart and delivery addresses.
