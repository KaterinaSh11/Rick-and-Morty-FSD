import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";
import { Layout } from "../../widgets/layout/Layout";
import { lazy } from "react";
import "../styles/App.css";

const MainPage = lazy(() => import("../../pages/main/MainPage"));
const CategoriesPage = lazy(() => import("../../pages/categories/CategoriesPage"));
const CharacterDetail = lazy(() => import("../../pages/character-detail/CharacterDetail"));
const LocationDetail = lazy(() => import("../../pages/location-detail/LocationDetail"));
const EpisodeDetail = lazy(() => import("../../pages/episode-detail/EpisodeDetail"));
const Login = lazy(() => import("../../pages/login/Login"));
const NotFound = lazy(() => import("../../pages/not-found/NotFound"));

 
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
