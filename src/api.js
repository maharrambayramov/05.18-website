// Products store. The app first called a local Express server (localhost:5050),
// which doesn't exist online, so products are kept in the browser's localStorage.
const STORAGE_KEY = "shop-products";

const img = (seed) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/400/300`;

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 89, category: "Audio", image: img("headphones") },
  { id: 2, name: "Smart Watch", price: 149, category: "Wearables", image: img("watch") },
  { id: 3, name: "Mechanical Keyboard", price: 75, category: "Accessories", image: img("keyboard") },
  { id: 4, name: "4K Monitor", price: 329, category: "Displays", image: img("monitor") },
  { id: 5, name: "Bluetooth Speaker", price: 59, category: "Audio", image: img("speaker") },
  { id: 6, name: "Gaming Mouse", price: 45, category: "Accessories", image: img("mouse") },
];

const save = (products) => localStorage.setItem(STORAGE_KEY, JSON.stringify(products));

export const getProducts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  save(SAMPLE_PRODUCTS);
  return SAMPLE_PRODUCTS;
};

export const addProduct = ({ name, price, category, image }) => {
  const product = { id: Date.now(), name, price: Number(price), category, image: image || img(name) };
  save([...getProducts(), product]);
  return product;
};

export const deleteProduct = (id) => save(getProducts().filter((p) => p.id !== id));
