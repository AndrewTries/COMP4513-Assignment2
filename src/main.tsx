import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import { AppRoutes } from './routes/routes.js';

createRoot(document.getElementById('root') as HTMLElement).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
)
