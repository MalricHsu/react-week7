import { createHashRouter, Navigate } from "react-router-dom";
import App from "./assets/layout/App";
import Login from "./assets/page/admin/Login";
import Layout from "./assets/layout/FrontLayout";
import Homepage from "./assets/page/front/Homepage";
import ProductPage from "./assets/page/front/ProductPage";
import ProductDetail from "./assets/page/front/ProductDetail";
import Cart from "./assets/page/front/Cart";
import AdminLayout from "./assets/layout/AdminLayout";
import AdminProducts from "./assets/page/admin/AdminProducts";
import NotFound404 from "./assets/page/front/NotFound404";
import NotFoundAdmin404 from "./assets/page/admin/NotFoundAdmin404";
import ProtectedRoute from "./assets/page/admin/ProtectedRoute";

const router = createHashRouter([
  {
    path: "/",
    element: <App />, // 最外層：Context Providers
    children: [
      {
        path: "/", // 前台區塊
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Homepage />,
          },
          {
            path: "product",
            element: <ProductPage />,
          },
          {
            path: "product/:id",
            element: <ProductDetail />,
          },
          {
            path: "cart",
            element: <Cart />,
          },
          {
            path: "*",
            element: <NotFound404 />,
          },
        ],
      },
      // 登入頁
      {
        path: "/admin/login",
        element: <Login />,
      },
      // 後台區塊
      {
        path: "/admin",
        element: <ProtectedRoute />, // 第一關：檢查權限
        children: [
          {
            index: true,
            element: <Navigate to="/admin/index" replace={true} />,
          },
          {
            path: "index",
            element: <AdminLayout />,
            children: [
              {
                path: "products",
                element: <AdminProducts />,
              },
            ],
          },
          {
            path: "*",
            element: <NotFoundAdmin404 />,
          },
        ],
      },
    ],
  },
]);

export default router;
