import { createRoot } from 'react-dom/client';
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./providers/AuthContext";
import { router } from './router/router';
import './styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) throw new Error("Root element not found");

createRoot(rootElement).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);