import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayouts from "./layouts/MainLayouts.jsx";
import AddTask from "./components/AddTask.jsx";
import Error from "./components/Error.jsx";
import Home from "./components/Home.jsx";
import AuthLayouts from "./layouts/AuthLayouts.jsx";
import Login from "./components/Login.jsx";
import SignUp from "./components/SignUp.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import PostedTask from "./components/PostedTask.jsx";
import BrowseTask from "./components/BrowseTask.jsx";
import TaskDetails from "./components/TaskDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      { index: true, Component: Home },
      {
        path: "/addTask",
        Component: AddTask,
      },
      {
        path: "/browse",
        loader: () => fetch("http://localhost:3000/addTask"),
        Component: BrowseTask,
      },
      {
        path: "/tDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/addTask/${params.id}`),
        Component: TaskDetails,
      },
      {
        path: "/postedTask",
        Component: PostedTask,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayouts></AuthLayouts>,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/signup",
        Component: SignUp,
      },
    ],
  },
  {
    path: "/*",
    Component: Error,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
