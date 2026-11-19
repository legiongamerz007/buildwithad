import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Layout from "./components/site/Layout.jsx";
import Home from "./pages/site/Home.jsx";
import Work from "./pages/site/Work.jsx";
import WorkDetail from "./pages/site/WorkDetail.jsx";
import Services from "./pages/site/Services.jsx";
import About from "./pages/site/About.jsx";
import Process from "./pages/site/Process.jsx";
import Contact from "./pages/site/Contact.jsx";
import ProspectsIndex from "./pages/ProspectsIndex.jsx";
import ProspectLandingRoute from "./pages/ProspectLandingRoute.jsx";
import GiltlaneStudio from "./pages/giltlane/Studio.jsx";
import GiltlaneDeck from "./pages/giltlane/Deck.jsx";
import GiltlaneSizzle from "./pages/giltlane/Sizzle.jsx";
import GiltlaneOnePager from "./pages/giltlane/OnePager.jsx";
import GiltlaneWork from "./pages/giltlane/Work.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/prospects" element={<ProspectsIndex />} />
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
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
