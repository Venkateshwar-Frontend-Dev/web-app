import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProviderCustom } from "./context/ThemeContext.jsx";
import "@fontsource/inter";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProviderCustom>
      <App />
    </ThemeProviderCustom>
  </StrictMode>,
);
