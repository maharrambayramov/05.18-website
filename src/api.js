// Products store. The app first called a local Express server (localhost:5050),
// which doesn't exist online, so products are kept in the browser's localStorage.
const STORAGE_KEY = "shop-products";

// Product photos live in public/images/products (sources and licences: public/images/products/CREDITS.md).
// A full URL is built so it passes the "image must be a URL" check in the edit form.
const photo = (file) => new URL(`images/products/${file}`, document.baseURI).href;

// Fallback for products added without an image
const placeholder = (seed) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/400/300`;

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 89, category: "Audio", image: photo("headphones.jpg") },
  { id: 2, name: "Smart Watch", price: 149, category: "Wearables", image: photo("smartwatch.jpg") },
  { id: 3, name: "Mechanical Keyboard", price: 75, category: "Accessories", image: photo("keyboard.jpg") },
  { id: 4, name: "4K Monitor", price: 329, category: "Displays", image: photo("monitor.jpg") },
  { id: 5, name: "Bluetooth Speaker", price: 59, category: "Audio", image: photo("speaker.jpg") },
  { id: 6, name: "Gaming Mouse", price: 45, category: "Accessories", image: photo("mouse.jpg") },
];

const save = (products) => localStorage.setItem(STORAGE_KEY, JSON.stringify(products));

// Visitors who opened the shop before saw random picsum photos for the sample
// products. Swap those for the real product photos.
const upgradeOldImages = (products) =>
  products.map((p) => {
    const sample = SAMPLE_PRODUCTS.find((s) => s.id === p.id);
    return sample && /picsum\.photos/.test(p.image || "") ? { ...p, image: sample.image } : p;
  });

export const getProducts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const products = upgradeOldImages(JSON.parse(saved));
    save(products);
    return products;
  }
  save(SAMPLE_PRODUCTS);
  return SAMPLE_PRODUCTS;
};

export const getProduct = (id) => getProducts().find((p) => p.id === Number(id));

export const addProduct = ({ name, price, category, image }) => {
  const product = { id: Date.now(), name, price: Number(price), category, image: image || placeholder(name) };
  save([...getProducts(), product]);
  return product;
};

export const updateProduct = (id, { name, price, category, image }) => {
  let updated = null;
  save(
    getProducts().map((p) => {
      if (p.id !== Number(id)) return p;
      updated = { ...p, name, price: Number(price), category, image: image || p.image || placeholder(name) };
      return updated;
    })
  );
  return updated;
};

export const deleteProduct = (id) => save(getProducts().filter((p) => p.id !== id));
