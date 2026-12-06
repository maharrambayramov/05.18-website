# TechShop: Online Store + Admin Dashboard

**Live demo:** https://maharrambayramov.github.io/05.18-website/

A React online store with two layouts:

- **Shop:** home page with featured products, a products page with search, category filter and sorting, and an about page
- **Admin (`/admin`):** dashboard with stats, an add-product form with validation, and a products table with delete

Products added in the admin panel show up in the shop right away. Data is kept in the browser's `localStorage` (`src/api.js`).

**Tech:** React 18, React Router 6 (nested routes, `createHashRouter`), Chakra UI, react-hook-form + yup.

```bash
npm install
npm start        # development
npm run deploy   # publish to GitHub Pages
```
