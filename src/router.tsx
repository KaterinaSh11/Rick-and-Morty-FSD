import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import { ProtectedRoute } from "./components";
import { Layout } from "./components";
import { lazy } from "react";
import "./App.css";

const MainPage = lazy(() => import("./pages/MainPage/MainPage"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage/CategoriesPage"));
const CharacterDetail = lazy(() => import("./pages/CharacterDetail/CharacterDetail"));
const LocationDetail = lazy(() => import("./pages/LocationDetail/LocationDetail"));
const EpisodeDetail = lazy(() => import("./pages/EpisodeDetail/EpisodeDetail"));
const Login = lazy(() => import("./pages/Login/Login"));
const NotFound = lazy(() => import("./pages/NotFound"));

 
export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<MainPage />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/characters" element={<CategoriesPage type="characters" />} />
        <Route path="/locations" element={<CategoriesPage type="locations" />}  />
        <Route path="/episodes" element={<CategoriesPage type="episodes" />} />

        <Route path="/characters/:id" element={<CharacterDetail />} />
        <Route path="/locations/:id" element={<LocationDetail />} />
        <Route path="/episodes/:id" element={<EpisodeDetail />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  )
);
