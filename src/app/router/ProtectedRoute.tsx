import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "../providers/AuthContext";

export const ProtectedRoute = () => {
  const { isAuth } = useAuth();
  const location = useLocation();

  if (!isAuth) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
