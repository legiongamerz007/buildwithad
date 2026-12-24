import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from "react-router-dom";
import "./index.css";
import {
  ProspectsIndex,
  ProspectLandingRoute,
  GiltlaneStudio,
  GiltlaneDeck,
  GiltlaneSizzle,
  GiltlaneOnePager,
  GiltlaneWork,
} from "./pages/pitches.js";
import Layout from "./components/site/Layout.jsx";
import Home from "./pages/site/Home.jsx";
import Work from "./pages/site/Work.jsx";
import WorkDetail from "./pages/site/WorkDetail.jsx";
import Services from "./pages/site/Services.jsx";
import About from "./pages/site/About.jsx";
import Experience from "./pages/site/Experience.jsx";
import Contact from "./pages/site/Contact.jsx";
import NotFound from "./pages/site/NotFound.jsx";
import { REDIRECTS } from "./data/pages.js";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<WorkDetail />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {Object.entries(REDIRECTS).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* The full list is for local use only. Individual previews stay reachable by link. */}
      {ProspectsIndex && <Route path="/prospects" element={<ProspectsIndex />} />}
      <Route path="/prospects/:slug" element={<ProspectLandingRoute />} />
      <Route path="/giltlane" element={<GiltlaneStudio />} />
      <Route path="/giltlane/" element={<GiltlaneStudio />} />
      <Route path="/giltlane/deck" element={<GiltlaneDeck />} />
      <Route path="/giltlane/deck/" element={<GiltlaneDeck />} />
      <Route path="/giltlane/sizzle" element={<GiltlaneSizzle />} />
      <Route path="/giltlane/sizzle/" element={<GiltlaneSizzle />} />
      <Route path="/giltlane/one-pager" element={<GiltlaneOnePager />} />
      <Route path="/giltlane/one-pager/" element={<GiltlaneOnePager />} />
      <Route path="/giltlane/work/education-crm" element={<GiltlaneWork />} />
      <Route path="/giltlane/work/education-crm/" element={<GiltlaneWork />} />
    </>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Suspense fallback={null}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode>
);
