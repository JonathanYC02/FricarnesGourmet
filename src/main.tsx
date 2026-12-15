import { createRoot } from "react-dom/client";
import "./style.css";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("No se encontro el elemento root.");
}

createRoot(rootElement).render(
  <App />
);
