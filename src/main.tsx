import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import QRPreview from "./QRPreview";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QRPreview />
  </StrictMode>
);