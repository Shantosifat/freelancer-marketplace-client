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
import Privateroute from "./Provider/Privateroute.jsx";
import UpdateDetails from "./components/UpdateDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    children: [
      { index: true, Component: Home },
      {
        path: "/addTask",
        element: (
          <Privateroute>
            <AddTask></AddTask>
          </Privateroute>
        ),
      },
      {
        path: "/browse",
        loader: () => fetch("https://freelance-marketplace-server-tau.vercel.app/addTask"),
        Component: BrowseTask,
      },
      {
        path:'/updateTask/:id',
        loader: ({ params }) => fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask/${params.id}`),
        Component: UpdateDetails
      },

      {
        path: "/postedTask",
        element: (
          <Privateroute>
            <PostedTask></PostedTask>
          </Privateroute>
        ),
      },
    ],
  },
  {
    path: "/task-details/:id",
    loader: ({ params }) => fetch(`https://freelance-marketplace-server-tau.vercel.app/addTask/${params.id}`),
    element: (
      <Privateroute>
        <TaskDetails></TaskDetails>
      </Privateroute>
    ),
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
