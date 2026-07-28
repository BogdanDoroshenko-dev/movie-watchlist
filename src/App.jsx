import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Search from './pages/Search'
import Watchlist from './pages/Watchlist'
import { createBrowserRouter,RouterProvider } from 'react-router'
import Layout from './components/Layout'
function App() {
  const router=createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
          {index:true, element: <Home/>},
          {path:'search', element: <Search/>},
          {path:'watchlist', element: <Watchlist/>},
    ]
  }
  ])

  return <RouterProvider router={router}/>
}

export default App
