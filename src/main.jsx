import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayouts from './layouts/MainLayouts.jsx'
import AddTask from './components/AddTask.jsx'
import Error from './components/Error.jsx'
import Home from './components/Home.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    Component: MainLayouts,
    children:[
      {index: true, Component: Home},
      {
        path: '/addTask',
        Component: AddTask
      },

    ]
  },
  {
    path: '/*',
    Component: Error
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
