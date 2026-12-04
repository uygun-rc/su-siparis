import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Accounting } from "./pages/Accounting";
import Customers from './pages/Customers';
import { Settings } from "./pages/Settings";
import { Delivered } from "./pages/Delivered";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "delivered", Component: Delivered },
      { path: "accounting", Component: Accounting },
      { path: "customers", Component: Customers },
      { path: "settings", Component: Settings },
    ],
  },
]);