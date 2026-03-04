import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.tsx";
import "./index.css";
import { ThemeProvider } from "./theme/ThemeProvider";

registerSW({ immediate: true });

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system" storageKey="theme">
    <App />
  </ThemeProvider>
);
