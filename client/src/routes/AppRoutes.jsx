import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Catalogue from "./../pages/Catalogue";
import App from "../pages/App";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
    },
    {
      path: "/catalogue",
      element: <Catalogue />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
