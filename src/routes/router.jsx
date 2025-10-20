// react-router-dom
import { createBrowserRouter, createRoutesFromElements, Route, Navigate } from "react-router-dom";

// pages
import HomePage from "../pages/HomePage";
import PlanetsPage from "../pages/PlanetsPage";
import SpacecraftsPage from "../pages/SpacecraftsPage";
import SpacecraftPage from "../pages/SpacecraftPage";
import ConstructionPage from "../pages/ConstructionPage";

// layouts
import RootLayout from "../layouts/RootLayout";
import SpacecraftsLayout from "../layouts/SpacecraftsLayout";

// router
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="planets" element={<PlanetsPage/>}/>
      <Route path="spacecrafts" element={<SpacecraftsLayout/>}>
        <Route index element={<SpacecraftsPage/>}/>
        <Route path=":name" element={<SpacecraftPage/>}/>
        <Route path="construction" element={<ConstructionPage/>}/>
        <Route path="*" element={<Navigate to="/" replace />}/>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />}/>
    </Route>
  )
);

export default router;