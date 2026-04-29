import { Outlet } from "react-router-dom";
import { Navbar } from "../navbar/Navbar";
import { useAuth } from "../../app/providers/AuthContext";
import { ErrorBoundary } from "../../app/providers/ErrorBoundary";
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
