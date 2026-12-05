import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import './App.css'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from './Layout.jsx'
import PortfolioPage from './PortfolioPage.jsx'
import { Toaster } from 'react-hot-toast';



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route index element={<PortfolioPage />} />
      <Route path='about' element={<PortfolioPage />} />
      <Route path='contact' element={<PortfolioPage />} />
      <Route path='projects' element={<PortfolioPage />} />
      <Route path='*' element={<PortfolioPage />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
    <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
  </React.StrictMode>,
)