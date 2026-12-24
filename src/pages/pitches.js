import { lazy } from "react";

// Pitch pages kept apart from the main site, loaded only when someone opens one.
/** Outreach list, available with `npm run dev` only. */
export const ProspectsIndex = import.meta.env.DEV
  ? lazy(() => import("./ProspectsIndex.jsx"))
  : null;
export const ProspectLandingRoute = lazy(() => import("./ProspectLandingRoute.jsx"));
export const GiltlaneStudio = lazy(() => import("./giltlane/Studio.jsx"));
export const GiltlaneDeck = lazy(() => import("./giltlane/Deck.jsx"));
export const GiltlaneSizzle = lazy(() => import("./giltlane/Sizzle.jsx"));
export const GiltlaneOnePager = lazy(() => import("./giltlane/OnePager.jsx"));
export const GiltlaneWork = lazy(() => import("./giltlane/Work.jsx"));
