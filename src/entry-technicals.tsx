import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./index.css";
import Technicals from "./pages/Technicals";

/* The page text is already in the HTML (see src/prerender.tsx); this makes it interactive. */
hydrateRoot(
  document.getElementById("root")!,
  <StrictMode>
    {/* Reduced motion: Framer drops transforms and keeps opacity fades. */}
    <MotionConfig reducedMotion="user">
      <Technicals />
    </MotionConfig>
  </StrictMode>
);
