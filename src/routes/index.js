import MainRoot from "../Pages/Client/MainRoot";
import Home from "../Pages/Client/Home";
import About from "../Pages/Client/About";
import Products from "../Pages/Client/Products";
import Basket from "../Pages/Client/Basket";
import Checkout from "../Pages/Client/Checkout";
import AdminRoot from "../Pages/Admin/AdminRoot";
import Dashboard from "../Pages/Admin/Dashboard";
import AddProducts from "../Pages/Admin/AddProducts";
import ProductsTable from "../Pages/Admin/ProductsTable";

// Child paths are relative to their parent: /admin, /admin/addproduct, ...
export const ROUTES = [
  {
    path: "/",
    element: <MainRoot />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "products", element: <Products /> },
      { path: "basket", element: <Basket /> },
      { path: "checkout", element: <Checkout /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminRoot />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "addproduct", element: <AddProducts /> },
      { path: "editproduct/:id", element: <AddProducts /> },
      { path: "productstable", element: <ProductsTable /> },
    ],
  },
];
