/* Build step only: turns each page into plain HTML, so search engines, AI assistants and link previews
 * can read it without running JavaScript. scripts/prerender.mjs writes the result into dist/. */
import { StrictMode, type ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { MotionConfig } from "framer-motion";
import Home from "./pages/Home";
import Install from "./pages/Install";
import Technicals from "./pages/Technicals";

const page = (el: ReactElement) =>
  renderToString(<StrictMode><MotionConfig reducedMotion="user">{el}</MotionConfig></StrictMode>);

export const pages: Record<string, () => string> = {
  "index.html": () => page(<Home />),
  "install.html": () => page(<Install />),
  "technicals.html": () => page(<Technicals />),
};
