import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.js'
import { AppRoutes } from './routes/routes.js';

createRoot(document.getElementById('root') as HTMLElement).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
)
