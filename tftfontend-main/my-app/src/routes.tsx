import type { RouteObject } from "react-router-dom";
import { ItemPlacement } from "./item";
import ChampionFilters from "./explorer";
import { ChampionPlacement } from "./unit";
import { TraitPlacement } from "./trait";
import Layout from "./layout";
import LittleBuddyBotLinks from "./information";
const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,        // Layout wraps every page
    children: [
      { index: true, element: <ChampionFilters /> }, // "/"
      { path: "/items", element: <ItemPlacement /> }, // "/items"
      { path: "/units", element: <ChampionPlacement /> }, // "/unit"
      { path: "/traits", element: <TraitPlacement /> }, // "/trait"
      { path: "/information", element: <LittleBuddyBotLinks /> }, // "/information"
    ],
  },
];

export default routes;

