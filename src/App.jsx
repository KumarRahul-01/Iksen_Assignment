import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductLists from "./components/products/ProductLists";
import ProductDetailsModal from "./components/products/ProductDetailsModal";
import Signin from "./components/auth/Signin";
import Home from "./components/Pages/Home";
import Register from "./components/auth/Register";
import Root from "./components/Layouts/Root";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/register", element: <Register /> },
        { path: "/signin", element: <Signin /> },
        {
          path: "/products",
          element: <ProductLists />,
        },
        {
          path: "/products/:id",
          element: <ProductDetailsModal />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
