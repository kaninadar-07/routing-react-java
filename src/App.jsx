import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Common/Layout'
import Home from './Components/Home'
import Register from './Components/Register'
import Product from './Components/Product'
import Contact from './Components/Contact'
import NotFound from './Components/NotFound'
import Reducer from './Components/Reducer'
import Memoization from './Components/Memoization'

const router=createBrowserRouter([
  {
    path:'',
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>,
      },

      {
        path:"register",
        element:<Register/>,
      },

      {
        path:"Products/:id",
        element:<Product/>,
      },

      {
        path:"contact",
        element:<Contact/>,
      },

       {
        path:"reducer",
        element:<Reducer/>,
      },

      {
        path:"memoization",
        element:<Memoization/>,
      },

      {
        path:"*",
        element:<NotFound/>,
      },

     


      
    ]
  }
])

function App() {

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
