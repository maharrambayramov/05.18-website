# TechShop: Online Store + Admin Dashboard

**Live demo:** https://maharrambayramov.github.io/05.18-website/

A React online store with two layouts:

- **Shop:** home page with featured products, a products page with search, category filter and sorting, and an about page
- **Basket and checkout:** add to basket, change quantities, order form with validation
- **Admin (`/admin`):** dashboard with stats, add and edit product forms with validation, and a products table with edit and delete

Products added or edited in the admin panel show up in the shop right away (each product card also has an edit button). Data is kept in the browser's `localStorage` (`src/api.js`).

**Tech:** React 18, React Router 6 (nested routes, `createHashRouter`), Chakra UI with a custom theme (`src/theme.js`), react-hook-form + yup.

Product photos are from Wikimedia Commons, see [credits](public/images/products/CREDITS.md).

```bash
npm install
npm start        # development
npm run deploy   # publish to GitHub Pages
```
