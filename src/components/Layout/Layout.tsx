import { Outlet } from "react-router-dom";
import { Navbar } from "../Navbar/Navbar";
import { useAuth } from "../../AuthContext";
import { ErrorBoundary } from "../";
import { Suspense } from "react";

export const Layout = () => {
  const { isAuth } = useAuth();
  return (
    <>
      {isAuth && <Navbar />}
      <ErrorBoundary>
        <Suspense fallback={<div>Загрузка...</div>}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </>
  );
};
