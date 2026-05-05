import React from "react";
import { createRoot } from "react-dom/client";
import Wireframe from "./wireframe";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Wireframe />
  </React.StrictMode>,
);
