import { createRoot } from "react-dom/client";
import "./index.css";
import "../components/styles/fonts.css";
import "../components/styles/scrollbar.css";
import "../components/styles/global.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { StrictMode } from "react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
