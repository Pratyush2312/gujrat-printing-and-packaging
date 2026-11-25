import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Catalogue from "./../pages/Catalogue";
import Landing from "../pages/Landing";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Landing />,
    },
    {
      path: "/catalogue",
      element: <Catalogue />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
